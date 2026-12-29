import random
random.seed(3)
items=[('Neem soap',35),('Sandal soap',55),('Aloe soap',40),('Charcoal soap',60)]
for f in range(1,101):
    rows=[]
    for i in range(5200):
        n,p=random.choice(items);q=random.randint(1,200)
        rows.append(f'["S{f}-{i+1}","{n}",{q},{p*q}]')
    open(f'data/sales-{f}.js','w').write(f'window.ARCHIVE[{f}]=[\n'+',\n'.join(rows)+'\n];\n')
open('data/index.js','w').write('window.FILES=100;\n')
