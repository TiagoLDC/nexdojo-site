"""
Cria e popula a academia FICTÍCIA usada nos prints/clipes da landing page.

Roda contra a API do QAS (https://qas.nexdojo.com.br/api) usando as mesmas rotas
que o sistema usa. Tudo o que é criado pertence só à academia de demonstração.

Uso:  py seed_demo.py           (cria a academia se não existir e popula se estiver vazia)
Credenciais do admin de demonstração: capture/.env (fora do git; o repositório é público).
"""
import json, os, random, secrets, sys, urllib.request, urllib.error
from datetime import date, timedelta

sys.stdout.reconfigure(encoding='utf-8')
random.seed(42)  # mesmos dados a cada execução

API = 'https://qas.nexdojo.com.br/api'
HERE = os.path.dirname(os.path.abspath(__file__))
ENV = os.path.join(HERE, '.env')

ACADEMY = {
    'name': 'Academia Tatame Nex',
    'owner_name': 'Carlos Andrade',
    'email': 'demo.tatame@nexdojo.com.br',
    'cep': '01310-100',
    'address': 'Av. Paulista, São Paulo - SP',
    'address_number': '1000',
    'phone': '(11) 4000-0000',
}

# ── .env ─────────────────────────────────────────────────────────────────────
def load_env():
    env = {}
    if os.path.exists(ENV):
        for line in open(ENV, encoding='utf-8'):
            if '=' in line:
                k, v = line.strip().split('=', 1)
                env[k] = v
    return env

env = load_env()
if 'DEMO_PASSWORD' not in env:
    env['DEMO_EMAIL'] = ACADEMY['email']
    env['DEMO_PASSWORD'] = 'Demo#' + secrets.token_urlsafe(9)
    env['DEMO_URL'] = 'https://qas.nexdojo.com.br'
    with open(ENV, 'w', encoding='utf-8') as f:
        f.write(''.join(f'{k}={v}\n' for k, v in env.items()))

TOKEN = None

def call(method, path, body=None, ok=(200, 201)):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(API + path, data=data, method=method)
    req.add_header('Content-Type', 'application/json')
    if TOKEN:
        req.add_header('Authorization', f'Bearer {TOKEN}')
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            raw = r.read().decode()
            return r.status, (json.loads(raw) if raw else None)
    except urllib.error.HTTPError as e:
        raw = e.read().decode(errors='replace')
        try:
            return e.code, json.loads(raw)
        except Exception:
            return e.code, {'error': raw[:200]}

def must(method, path, body=None):
    st, js = call(method, path, body)
    if st not in (200, 201):
        raise SystemExit(f'{method} {path} -> {st} {js}')
    return js

def unwrap(js):
    return js.get('data', js) if isinstance(js, dict) else js

# ── 1. Academia + login ──────────────────────────────────────────────────────
st, js = call('POST', '/auth/register/academy', {**ACADEMY, 'password': env['DEMO_PASSWORD']})
print('academia:', 'criada' if st == 201 else f'já existia ({st}: {js.get("error") if isinstance(js, dict) else js})')

login = must('POST', '/auth/login', {'email': env['DEMO_EMAIL'], 'password': env['DEMO_PASSWORD']})
TOKEN = login['token']
academy_id = login['user'].get('academyId') or login['user'].get('academy_id')
print('login ok, academia', academy_id)

existing = unwrap(must('GET', '/students?limit=1000'))
RESUME = bool(existing)  # alunos já criados numa execução anterior: retoma do financeiro


def load_existing():
    """Execução anterior já criou as pessoas: lê o que precisa da API."""
    global instructors, plans, students
    instructors = [i['id'] for i in unwrap(must('GET', '/instructors'))]
    plans = {}
    for pl in unwrap(must('GET', '/plans')):
        key = {'Adulto Gi': 'adulto', 'Adulto Livre': 'livre', 'Kids': 'kids', 'Feminino': 'fem'}[pl['name'].split(' ·')[0]]
        plans[key] = {'id': pl['id'], 'price': float(pl['price']), 'schedules': pl.get('schedules', [])}
    by_id = {v['id']: k for k, v in plans.items()}
    students = []
    for st_ in existing:
        jd = st_.get('joinDate') or st_.get('join_date') or today.isoformat()
        students.append({'id': st_['id'], 'plan': by_id.get(st_.get('planId') or st_.get('plan_id'), 'adulto'),
                         'active': (st_.get('status') == 'Active'), 'join': date.fromisoformat(str(jd)[:10]),
                         'name': st_['name']})
    print(f'retomando: {len(students)} alunos, {len(plans)} planos, {len(instructors)} instrutores')

if RESUME:
    today = date.today()
    load_existing()
else:
    # ── 2. Instrutores ───────────────────────────────────────────────────────────
    INSTRUCTORS = [
        ('Ricardo Mendes', 'Preta', 3, '1979-03-14'),
        ('Juliana Costa', 'Preta', 1, '1988-08-02'),
        ('Bruno Lima', 'Marrom', 2, '1993-11-21'),
    ]
    instructors = []
    for name, belt, stripes, birth in INSTRUCTORS:
        js = must('POST', '/instructors', {'name': name, 'belt': belt, 'stripes': stripes, 'birth_date': birth,
                                            'status': 'Active', 'gender': 'Feminino' if name.startswith('Juliana') else 'Masculino',
                                            'specialties': 'Jiu-Jitsu, No-Gi', 'phone': '(11) 98000-00' + str(len(instructors) + 10)})
        instructors.append(unwrap(js)['id'])
    print('instrutores:', len(instructors))

    # ── 3. Planos (day_of_week: 0=Dom … 6=Sáb) ───────────────────────────────────
    def sched(days, start, end):
        return [{'day_of_week': d, 'start_time': start, 'end_time': end} for d in days]

    PLANS = [
        dict(key='adulto', name='Adulto Gi · 3x por semana', duration_months=1, classes_per_week=3, price=189.90,
             category='Adulto', schedules=sched([1, 3, 5], '19:00', '20:30'), instructor_id=instructors[0]),
        dict(key='livre', name='Adulto Livre · Gi + No-Gi', duration_months=1, price=239.90, category='Adulto',
             free_schedule=1, free_days=1, schedules=sched([1, 2, 3, 4, 5], '07:00', '08:00'), instructor_id=instructors[1]),
        dict(key='kids', name='Kids · 2x por semana', duration_months=1, classes_per_week=2, price=149.90, category='Kids',
             min_age=4, max_age=13, schedules=sched([2, 4], '17:30', '18:30'), instructor_id=instructors[2]),
        dict(key='fem', name='Feminino · Sábado', duration_months=1, classes_per_week=1, price=119.90, category='Feminino',
             schedules=sched([6], '10:00', '11:30'), instructor_id=instructors[1]),
    ]
    plans = {}
    for p in PLANS:
        key = p.pop('key')
        plans[key] = {**p, 'id': unwrap(must('POST', '/plans', {**p, 'active': True}))['id']}
    print('planos:', len(plans))

    # ── 4. Alunos (nomes inventados por combinação) ─────────────────────────────
    FIRST_M = ['Lucas', 'Gabriel', 'Rafael', 'Mateus', 'Pedro', 'Gustavo', 'Felipe', 'Diego', 'Henrique', 'Vinícius',
               'André', 'Leonardo', 'Rodrigo', 'Eduardo', 'Caio', 'Thiago', 'Renan', 'Samuel']
    FIRST_F = ['Ana', 'Mariana', 'Beatriz', 'Camila', 'Larissa', 'Fernanda', 'Isabela', 'Letícia', 'Patrícia', 'Bianca']
    KIDS_M = ['Miguel', 'Arthur', 'Davi', 'Heitor', 'Théo', 'Bernardo']
    KIDS_F = ['Helena', 'Alice', 'Laura', 'Manuela']
    LAST = ['Silva', 'Souza', 'Oliveira', 'Pereira', 'Almeida', 'Ribeiro', 'Carvalho', 'Gomes', 'Martins', 'Rocha',
            'Barbosa', 'Dias', 'Teixeira', 'Moreira', 'Cardoso', 'Nunes', 'Ramos', 'Freitas']
    ADULT_BELTS = ['Branca'] * 9 + ['Azul'] * 8 + ['Roxa'] * 5 + ['Marrom'] * 3 + ['Preta'] * 1
    KID_BELTS = ['Branca', 'Cinza e Branca', 'Cinza', 'Amarela e Branca', 'Amarela', 'Laranja']

    today = date.today()
    used = set()

    def person(first_list):
        while True:
            n = f'{random.choice(first_list)} {random.choice(LAST)}'
            if n not in used:
                used.add(n)
                return n

    def phone():
        return f'(11) 9{random.randint(6000, 9999)}-{random.randint(1000, 9999)}'

    students = []
    def add_student(name, gender, plan_key, belt, birth, overdue=False, inactive=False):
        join = today - timedelta(days=random.randint(40, 900))
        nxt = today + timedelta(days=random.randint(2, 28))
        if overdue:
            nxt = today - timedelta(days=random.randint(3, 25))
        body = {
            'name': name, 'gender': gender, 'belt': belt, 'stripes': random.randint(0, 4),
            'birth_date': birth.isoformat(), 'phone': phone(), 'status': 'Inactive' if inactive else 'Active',
            'join_date': join.isoformat(), 'plan_id': plans[plan_key]['id'], 'next_payment_date': nxt.isoformat(),
            'blood_type': random.choice(['O+', 'A+', 'B+', 'O-', 'AB+']),
            'emergency_contact': person(FIRST_F if gender == 'Masculino' else FIRST_M), 'emergency_phone': phone(),
            'weight': str(random.randint(58, 98)), 'height': str(random.randint(158, 190)),
        }
        if (today - birth).days < 18 * 365:
            body.update(guardian_name=person(FIRST_F), guardian_phone=phone(), guardian_relation='Mãe')
        sid = unwrap(must('POST', '/students', body))['id']
        students.append({'id': sid, 'plan': plan_key, 'active': not inactive, 'join': join, 'name': name})

    def adult_birth():
        return today - timedelta(days=random.randint(19 * 365, 45 * 365))

    for i in range(22):
        add_student(person(FIRST_M), 'Masculino', random.choice(['adulto', 'adulto', 'livre']), random.choice(ADULT_BELTS),
                    adult_birth(), overdue=i in (3, 11, 17), inactive=i in (8, 19))
    for i in range(9):
        add_student(person(FIRST_F), 'Feminino', random.choice(['fem', 'adulto', 'livre']), random.choice(ADULT_BELTS),
                    adult_birth(), overdue=i == 4)
    for i in range(10):
        add_student(person(KIDS_M if i % 3 else KIDS_F), 'Masculino' if i % 3 else 'Feminino', 'kids',
                    random.choice(KID_BELTS), today - timedelta(days=random.randint(5 * 365, 12 * 365)), overdue=i == 6)
    print('alunos:', len(students))

    # ── 5. Presenças retroativas (últimos 45 dias, nos dias do plano) ───────────
    days_of = {k: {s['day_of_week'] for s in p['schedules']} for k, p in plans.items()}
    ok = err = 0
    first_err = None
    for s in students:
        if not s['active']:
            continue
        assid = random.uniform(0.55, 0.92)
        for back in range(45, 0, -1):
            d = today - timedelta(days=back)
            if d < s['join']:
                continue
            dow = (d.weekday() + 1) % 7  # Python: 0=Seg → API: 0=Dom
            if dow not in days_of[s['plan']] or random.random() > assid:
                continue
            st, js = call('POST', '/attendance', {'student_id': s['id'], 'date': d.isoformat(), 'override_age': True})
            if st in (200, 201):
                ok += 1
            else:
                err += 1
                first_err = first_err or (st, js)
    print(f'presenças: {ok} ok, {err} recusadas', f'(primeira recusa: {first_err})' if first_err else '')


# ── 6. Financeiro: mensalidades dos últimos 3 meses + despesas ──────────────
if unwrap(must('GET', '/transactions')):
    print('financeiro já populado — parando aqui.')
    raise SystemExit(0)
fin = 0
for s in students:
    price = plans[s['plan']]['price']
    for m in range(3, 0, -1):
        d = today - timedelta(days=30 * m - random.randint(0, 5))
        if d < s['join']:
            continue
        must('POST', '/transactions', {'description': f'Mensalidade · {s["name"]}', 'amount': price, 'type': 'income',
                                   'category': 'Mensalidade', 'date': d.isoformat(), 'status': 'paid',
                                   'payment_method': random.choice(['Pix', 'Pix', 'Cartão', 'Dinheiro']),
                                   'student_id': s['id']})
        fin += 1
for m in range(3, 0, -1):
    d = today - timedelta(days=30 * m)
    for desc, val, cat in [('Aluguel do espaço', 4200, 'Aluguel'), ('Energia elétrica', 610 + m * 37, 'Contas'),
                           ('Produtos de limpeza', 180, 'Manutenção')]:
        must('POST', '/transactions', {'description': desc, 'amount': val, 'type': 'expense', 'category': cat,
                                   'date': d.isoformat(), 'status': 'paid', 'payment_method': 'Pix'})
        fin += 1
print('lançamentos financeiros:', fin)

# ── 7. Graduações recentes ───────────────────────────────────────────────────
grads = 0
for s, (belt, stripes, ago) in zip([x for x in students if x['active']][:4],
                                   [('Azul', 0, 12), ('Roxa', 0, 26), ('Azul', 1, 40), ('Cinza', 0, 18)]):
    st, js = call('POST', f'/students/{s["id"]}/graduate', {'new_belt': belt, 'new_stripes': stripes,
                  'date': (today - timedelta(days=ago)).isoformat(), 'instructor_id': instructors[0],
                  'notes': 'Graduação do semestre'})
    grads += st in (200, 201)
print('graduações:', grads)

# ── 8. Comunicados e calendário ──────────────────────────────────────────────
for title, content in [
    ('Seminário de passagem de guarda', 'Neste sábado, 10h, seminário aberto com o Prof. Ricardo Mendes. Traga um amigo!'),
    ('Horário de fim de ano', 'Entre 24/12 e 01/01 teremos apenas as aulas da manhã. Bons treinos e boas festas!'),
]:
    call('POST', '/announcements', {'title': title, 'content': content})
for ahead, typ, reason in [(5, 'event', 'Seminário de passagem de guarda'), (12, 'no-class', 'Feriado'),
                           (20, 'event', 'Graduação semestral')]:
    call('POST', '/calendar', {'date': (today + timedelta(days=ahead)).isoformat(), 'type': typ, 'reason': reason})
print('comunicados e eventos criados')
print('\nPronto. Login de demonstração em capture/.env')
