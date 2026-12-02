const lessonData = {
    title: "Практические задачи на Roblox Luau",
    topic: "Создание детали скриптом (Instance.new)",
    footer: "Интерактивные задачи по Roblox Studio",
    tasks: [
      {
        id: "task1",
        title: "Задача 1. Первый блок в мире",
        conditions: [
          "Создайте новую деталь с помощью функции <code>Instance.new(\"Part\")</code> и сохраните её в переменную <code>part</code>.",
          "Задайте детали имя <code>MyFirstPart</code> через свойство <code>Name</code>.",
          "Поместите деталь в <code>workspace</code> в самом конце скрипта, чтобы она появилась в игре."
        ],
        solution: `local part = Instance.new("Part")
part.Name = "MyFirstPart"

part.Parent = workspace`
      },
      {
        id: "task2",
        title: "Задача 2. Высокая башня",
        conditions: [
          "Создайте новую деталь <code>Part</code> и назовите её <code>Tower</code>.",
          "Установите размеры детали через <code>Vector3.new</code>: ширина (X) — <code>4</code>, высота (Y) — <code>20</code>, длина (Z) — <code>4</code>.",
          "Разместите башню в координатах <code>X = 0</code>, <code>Y = 10</code>, <code>Z = 0</code>, чтобы она стояла ровно на земле.",
          "Добавьте готовую башню в <code>workspace</code>."
        ],
        solution: `local tower = Instance.new("Part")
tower.Name = "Tower"
tower.Size = Vector3.new(4, 20, 4)
tower.Position = Vector3.new(0, 10, 0)

tower.Parent = workspace`
      },
      {
        id: "task3",
        title: "Задача 3. Парящая платформа",
        conditions: [
          "Создайте деталь с именем <code>SkyPlatform</code>.",
          "Сделайте её широкой и плоской: ширина <code>12</code>, высота <code>1</code>, длина <code>12</code>.",
          "Поднимите платформу высоко в небо на координаты <code>(15, 25, -10)</code>.",
          "Перенесите деталь в <code>workspace</code> после настройки всех свойств."
        ],
        solution: `local platform = Instance.new("Part")
platform.Name = "SkyPlatform"
platform.Size = Vector3.new(12, 1, 12)
platform.Position = Vector3.new(15, 25, -10)

platform.Parent = workspace`
      },
      {
        id: "task4",
        title: "Задача 4. Мост через пропасть",
        conditions: [
          "Создайте деталь и задайте ей имя <code>Bridge</code>.",
          "Установите размеры моста: ширина <code>6</code>, толщина <code>1</code>, длина <code>30</code>.",
          "Расположите мост по координатам <code>X = 0</code>, <code>Y = 5</code>, <code>Z = 20</code>.",
          "Добавьте мост в <code>workspace</code>."
        ],
        solution: `local bridge = Instance.new("Part")
bridge.Name = "Bridge"
bridge.Size = Vector3.new(6, 1, 30)
bridge.Position = Vector3.new(0, 5, 20)

bridge.Parent = workspace`
      },
      {
        id: "task5",
        title: "Задача 5. Исправь порядок для оптимизации",
        conditions: [
          "В коде ниже допущена ошибка оптимизации — свойство <code>Parent</code> задаётся до настройки размеров и позиции:",
          "<code>local wall = Instance.new(\"Part\")<br>wall.Parent = workspace<br>wall.Name = \"Wall\"<br>wall.Size = Vector3.new(16, 8, 2)<br>wall.Position = Vector3.new(-10, 4, 5)</code>",
          "Перепишите скрипт так, чтобы движок не перерисовывал деталь после каждой строки кода."
        ],
        solution: `local wall = Instance.new("Part")
wall.Name = "Wall"
wall.Size = Vector3.new(16, 8, 2)
wall.Position = Vector3.new(-10, 4, 5)

-- Parent всегда задаём в самом конце
wall.Parent = workspace`
      },
      {
        id: "task6",
        title: "Задача 6. Две ступеньки лестницы",
        conditions: [
          "В одном скрипте создайте две детали с именами <code>Step1</code> и <code>Step2</code> (используйте разные переменные, например <code>step1</code> и <code>step2</code>).",
          "Обе ступеньки должны иметь одинаковый размер: <code>Vector3.new(6, 1, 3)</code>.",
          "Первую ступеньку разместите в точке <code>(0, 1, 0)</code>, а вторую — чуть выше и дальше: <code>(0, 2, 3)</code>.",
          "Поместите обе детали в <code>workspace</code>."
        ],
        solution: `local step1 = Instance.new("Part")
step1.Name = "Step1"
step1.Size = Vector3.new(6, 1, 3)
step1.Position = Vector3.new(0, 1, 0)
step1.Parent = workspace

local step2 = Instance.new("Part")
step2.Name = "Step2"
step2.Size = Vector3.new(6, 1, 3)
step2.Position = Vector3.new(0, 2, 3)
step2.Parent = workspace`
      },
      {
        id: "task7",
        title: "Задача 7. Ворота из трёх деталей",
        conditions: [
          "Создайте два вертикальных столба <code>LeftPost</code> и <code>RightPost</code> размером <code>(2, 10, 2)</code>.",
          "Разместите левый столб в точке <code>(-5, 5, 0)</code>, а правый — в точке <code>(5, 5, 0)</code>.",
          "Создайте верхнюю перекладину <code>TopBeam</code> размером <code>(12, 2, 2)</code> и положите её сверху на столбы в координате <code>(0, 11, 0)</code>.",
          "Добавьте все три части ворот в <code>workspace</code>."
        ],
        solution: `local leftPost = Instance.new("Part")
leftPost.Name = "LeftPost"
leftPost.Size = Vector3.new(2, 10, 2)
leftPost.Position = Vector3.new(-5, 5, 0)
leftPost.Parent = workspace

local rightPost = Instance.new("Part")
rightPost.Name = "RightPost"
rightPost.Size = Vector3.new(2, 10, 2)
rightPost.Position = Vector3.new(5, 5, 0)
rightPost.Parent = workspace

local topBeam = Instance.new("Part")
topBeam.Name = "TopBeam"
topBeam.Size = Vector3.new(12, 2, 2)
topBeam.Position = Vector3.new(0, 11, 0)
topBeam.Parent = workspace`
      },
      {
        id: "task8",
        title: "Задача 8. Пирамида из трёх ярусов",
        conditions: [
          "Создайте нижний ярус <code>BaseLayer</code> размером <code>(12, 2, 12)</code> в позиции <code>(0, 1, 0)</code>.",
          "Создайте средний ярус <code>MiddleLayer</code> размером <code>(8, 2, 8)</code> строго над нижним (вычислите координату <code>Y</code> самостоятельно).",
          "Создайте верхний ярус <code>TopLayer</code> размером <code>(4, 2, 4)</code> строго над средним.",
          "Добавьте все ярусы в <code>workspace</code>."
        ],
        solution: `local base = Instance.new("Part")
base.Name = "BaseLayer"
base.Size = Vector3.new(12, 2, 12)
base.Position = Vector3.new(0, 1, 0)
base.Parent = workspace

local middle = Instance.new("Part")
middle.Name = "MiddleLayer"
middle.Size = Vector3.new(8, 2, 8)
middle.Position = Vector3.new(0, 3, 0)
middle.Parent = workspace

local top = Instance.new("Part")
top.Name = "TopLayer"
top.Size = Vector3.new(4, 2, 4)
top.Position = Vector3.new(0, 5, 0)
top.Parent = workspace`
      }
    ]
  };