fruits = [
    {
        "fruitId": 1,
        "fruitName": 'Apel',
        "fruitType": 'IMPORT',
        "stock": 10
    },
    {
        "fruitId": 2,
        "fruitName": 'Kurma',
        "fruitType": 'IMPORT',
        "stock": 20
    },
    {
        "fruitId": 3,
        "fruitName": 'apel',
        "fruitType": 'IMPORT',
        "stock": 50
    },
    {
        "fruitId": 4,
        "fruitName": 'Manggis',
        "fruitType": 'LOCAL',
        "stock": 100
    },
    {
        "fruitId": 5,
        "fruitName": 'Jeruk Bali',
        "fruitType": 'LOCAL',
        "stock": 10
    },
    {
        "fruitId": 5,
        "fruitName": 'KURMA',
        "fruitType": 'IMPORT',
        "stock": 20
    },
    {
        "fruitId": 5,
        "fruitName": 'Salak',
        "fruitType": 'LOCAL',
        "stock": 150
    }
]

## Soal 1
def getFruitName(fruits=fruits):
    fruitName = set()
    for fruit in fruits:
        fruitName.add(fruit['fruitName'].lower())
    
    for name in fruitName:
        print(name.capitalize())

getFruitName()

## Soal 2
def getFruitByType(fruits=fruits):
    grouped = {}  
    for fruit in fruits:
        fruitType = fruit['fruitType']
        name = fruit['fruitName'].lower().capitalize()
        
        if fruitType not in grouped:
            grouped[fruitType] = set()

        grouped[fruitType].add(name)
    
    for fruitType, names in grouped.items():
        print(f"{fruitType}: {', '.join(sorted(names))}")

getFruitByType()

## Soal 3
def getTotalStockByType(fruits=fruits):
    stockByType = {}
    for fruit in fruits:
        fruitType = fruit['fruitType']
        stock = fruit['stock']
        if fruitType in stockByType:
            stockByType[fruitType] += stock
        else:
            stockByType[fruitType] = stock
    
    for fruitType, totalStock in stockByType.items():
        print(f"{fruit_type}: {totalStock}")
getTotalStockByType()