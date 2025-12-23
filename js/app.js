
    // --- Data & State ---
    const lessonData = [
        {
            id: 1,
            title: "Дерево. Перебор вариантов",
            render: () => `
                <div class="flex flex-col items-center justify-center h-full text-center p-6 space-y-8 slide-enter">
                    <div class="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-indigo-100">
                        <img src="images/student.png" class="object-cover w-full h-full" alt="Студентка изучает деревья">
                    </div>
                    <div class="space-y-4 max-w-2xl">
                        <h2 class="text-3xl sm:text-4xl font-extrabold text-indigo-900 leading-tight">Деревья в Информатике</h2>
                        <p class="text-lg text-slate-600">Узнаем, как структурировать данные, решать комбинаторные задачи и выигрывать в логические игры с помощью деревьев.</p>
                        <button onclick="app.nextSlide()" class="mt-4 px-8 py-3 bg-indigo-600 text-white rounded-full font-bold shadow-lg hover:bg-indigo-700 hover:scale-105 transition transform">Начать урок</button>
                    </div>
                </div>
            `
        },
        {
            id: 2,
            title: "Что такое дерево?",
            render: () => `
                <div class="p-6 max-w-4xl mx-auto slide-enter h-full flex flex-col">
                    <h2 class="text-2xl font-bold text-indigo-900 mb-4 text-center">Определение дерева</h2>
                    
                    <div class="bg-blue-50 p-4 rounded-xl border-l-4 border-blue-500 mb-6 shadow-sm shrink-0">
                        <p class="text-lg"><span class="font-bold text-blue-700">Дерево</span> — это связный граф, в котором <span class="text-red-500 font-bold">нет циклов</span>.</p>
                        <ul class="list-disc ml-5 mt-2 text-slate-700 space-y-1 text-sm sm:text-base">
                            <li>Между любыми двумя вершинами существует <strong>ровно один путь</strong>.</li>
                            <li>Имеет строгую иерархическую структуру.</li>
                        </ul>
                    </div>

                    <div class="flex-1 flex flex-col items-center justify-center bg-white rounded-xl shadow-inner border border-slate-200 p-4 relative overflow-hidden" id="tree-interactive-container">
                        <p class="absolute top-4 left-4 text-xs text-slate-400 font-semibold uppercase tracking-wider">Нажми на узлы</p>
                        
                        <!-- SVG for connecting lines -->
                        <svg class="absolute inset-0 w-full h-full pointer-events-none" style="z-index:0">
                            <line x1="50%" y1="20%" x2="30%" y2="50%" stroke="#cbd5e1" stroke-width="2" />
                            <line x1="50%" y1="20%" x2="70%" y2="50%" stroke="#cbd5e1" stroke-width="2" />
                            <line x1="30%" y1="50%" x2="20%" y2="80%" stroke="#cbd5e1" stroke-width="2" />
                            <line x1="30%" y1="50%" x2="40%" y2="80%" stroke="#cbd5e1" stroke-width="2" />
                        </svg>

                        <!-- Nodes with z-10. Info Box needs higher z-index -->
                        <div class="absolute top-[15%] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center group cursor-pointer" onclick="app.showTooltip('root')">
                            <div class="w-12 h-12 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold shadow-lg ring-4 ring-indigo-100 group-hover:bg-indigo-600 transition">A</div>
                            <span class="mt-1 text-sm font-bold text-indigo-600 bg-white/80 px-2 rounded shadow opacity-0 group-hover:opacity-100 transition backdrop-blur-sm">Корень</span>
                        </div>

                        <div class="absolute top-[45%] left-[30%] -translate-x-1/2 z-10 flex flex-col items-center group cursor-pointer" onclick="app.showTooltip('node')">
                            <div class="w-10 h-10 rounded-full bg-slate-100 border-2 border-indigo-300 text-indigo-900 flex items-center justify-center font-bold shadow hover:bg-indigo-50 transition">B</div>
                            <span class="mt-1 text-xs text-slate-500 bg-white/80 px-1 rounded shadow opacity-0 group-hover:opacity-100 transition backdrop-blur-sm">Узел</span>
                        </div>

                        <div class="absolute top-[45%] left-[70%] -translate-x-1/2 z-10 flex flex-col items-center group cursor-pointer" onclick="app.showTooltip('leaf')">
                            <div class="w-10 h-10 rounded-full bg-emerald-100 border-2 border-emerald-300 text-emerald-900 flex items-center justify-center font-bold shadow hover:bg-emerald-50 transition">C</div>
                            <span class="mt-1 text-xs font-bold text-emerald-600 bg-white/80 px-1 rounded shadow opacity-0 group-hover:opacity-100 transition backdrop-blur-sm">Лист</span>
                        </div>

                        <div class="absolute top-[75%] left-[20%] -translate-x-1/2 z-10 flex flex-col items-center group cursor-pointer">
                            <div class="w-8 h-8 rounded-full bg-emerald-100 border-2 border-emerald-300 text-emerald-900 flex items-center justify-center text-xs font-bold shadow">D</div>
                        </div>
                        <div class="absolute top-[75%] left-[40%] -translate-x-1/2 z-10 flex flex-col items-center group cursor-pointer">
                            <div class="w-8 h-8 rounded-full bg-emerald-100 border-2 border-emerald-300 text-emerald-900 flex items-center justify-center text-xs font-bold shadow">E</div>
                        </div>

                        <!-- Info Box with z-50 to stay ON TOP of everything -->
                        <div id="tree-info" class="absolute bottom-4 z-50 bg-white p-3 rounded-lg border shadow-xl text-sm text-center max-w-xs transition-all duration-300 opacity-0 transform translate-y-4 mx-4">
                            Выберите элемент
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 3,
            title: "Примеры деревьев",
            render: () => `
                <div class="p-6 max-w-4xl mx-auto slide-enter h-full flex flex-col overflow-y-auto">
                    <h2 class="text-2xl font-bold text-indigo-900 mb-6 text-center">Где мы встречаем деревья?</h2>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <!-- File System -->
                        <div class="bg-white p-5 rounded-xl shadow-lg border border-slate-100">
                            <div class="flex items-center gap-3 mb-4 border-b pb-2">
                                <span class="material-symbols-outlined text-amber-500 text-3xl">folder_open</span>
                                <h3 class="font-bold text-lg">Файловая система</h3>
                            </div>
                            <div class="font-mono text-sm space-y-2 select-none cursor-pointer">
                                <div onclick="this.nextElementSibling.classList.toggle('hidden'); this.querySelector('.arrow').innerText = this.querySelector('.arrow').innerText === '▶' ? '▼' : '▶';" class="flex items-center hover:bg-slate-50 p-1 rounded">
                                    <span class="arrow w-4 text-xs text-slate-400">▼</span> 
                                    <span class="material-symbols-outlined text-slate-500 text-sm mr-1">hard_drive</span> C:
                                </div>
                                <div class="pl-4 space-y-2">
                                    <div onclick="this.nextElementSibling.classList.toggle('hidden'); this.querySelector('.arrow').innerText = this.querySelector('.arrow').innerText === '▶' ? '▼' : '▶';" class="flex items-center hover:bg-slate-50 p-1 rounded">
                                        <span class="arrow w-4 text-xs text-slate-400">▼</span>
                                        <span class="material-symbols-outlined text-amber-400 text-sm mr-1">folder</span> Documents
                                    </div>
                                    <div class="pl-8 space-y-1 text-slate-600">
                                        <div class="flex items-center"><span class="material-symbols-outlined text-blue-400 text-sm mr-1">description</span> report.docx</div>
                                        <div class="flex items-center"><span class="material-symbols-outlined text-green-400 text-sm mr-1">grid_on</span> budget.xlsx</div>
                                    </div>
                                    <div onclick="this.nextElementSibling.classList.toggle('hidden'); this.querySelector('.arrow').innerText = this.querySelector('.arrow').innerText === '▶' ? '▼' : '▶';" class="flex items-center hover:bg-slate-50 p-1 rounded">
                                        <span class="arrow w-4 text-xs text-slate-400">▶</span>
                                        <span class="material-symbols-outlined text-amber-400 text-sm mr-1">folder</span> Photos
                                    </div>
                                    <div class="pl-8 hidden text-slate-600">
                                        <div class="flex items-center"><span class="material-symbols-outlined text-purple-400 text-sm mr-1">image</span> summer.jpg</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Family Tree -->
                        <div class="bg-white p-5 rounded-xl shadow-lg border border-slate-100 flex flex-col">
                            <div class="flex items-center gap-3 mb-4 border-b pb-2">
                                <span class="material-symbols-outlined text-indigo-500 text-3xl">diversity_3</span>
                                <h3 class="font-bold text-lg">Генеалогическое древо</h3>
                            </div>
                            <div class="flex-1 flex flex-col justify-center items-center space-y-4">
                                <div class="flex flex-col items-center">
                                    <div class="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-xl mb-1">👴</div>
                                    <span class="text-xs font-bold">Дедушка</span>
                                </div>
                                <div class="w-0.5 h-4 bg-gray-300"></div>
                                <div class="flex gap-8 relative">
                                    <div class="absolute top-0 left-1/4 right-1/4 h-0.5 bg-gray-300"></div>
                                    <div class="flex flex-col items-center">
                                        <div class="w-0.5 h-2 bg-gray-300 mb-1"></div>
                                        <div class="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-lg mb-1">👨</div>
                                        <span class="text-xs">Папа</span>
                                    </div>
                                    <div class="flex flex-col items-center">
                                        <div class="w-0.5 h-2 bg-gray-300 mb-1"></div>
                                        <div class="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-lg mb-1">👩</div>
                                        <span class="text-xs">Тетя</span>
                                    </div>
                                </div>
                                <div class="w-full text-center mt-4">
                                    <p class="text-sm text-slate-500 italic">Иерархия: Предки → Потомки</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 4,
            title: "Дерево вариантов",
            render: () => `
                <div class="p-6 h-full flex flex-col slide-enter">
                    <div class="flex justify-between items-start mb-4 shrink-0">
                        <div>
                            <h2 class="text-2xl font-bold text-indigo-900">Дерево вариантов</h2>
                            <p class="text-slate-600 text-sm mt-1">Задача: Составить все трехзначные числа из цифр 1 и 2.</p>
                        </div>
                        <div class="bg-indigo-50 p-2 rounded-lg text-center hidden sm:block">
                            <span class="block text-xs text-slate-500 uppercase font-bold">Формула</span>
                            <span class="font-mono font-bold text-lg text-indigo-700">N<sup>k</sup> = 2<sup>3</sup> = 8</span>
                        </div>
                    </div>

                    <div class="flex-1 bg-white rounded-xl shadow border overflow-x-auto p-4 flex justify-center items-start min-h-[300px] text-xs sm:text-sm">
                        <div class="tf-tree">
                            <ul>
                                <li>
                                    <div class="bg-slate-800 text-white px-3 py-1 rounded text-sm z-10">Старт</div>
                                    <ul>
                                        <!-- Branch 1 -->
                                        <li>
                                            <div class="tree-node border-blue-400 bg-blue-50 text-blue-800">1</div>
                                            <ul>
                                                <li>
                                                    <div class="tree-node border-blue-300 bg-blue-50">1</div>
                                                    <ul>
                                                        <li>
                                                            <div class="tree-node border-blue-200 bg-blue-50">1</div>
                                                            <div class="tree-leaf mt-2">111</div>
                                                        </li>
                                                        <li>
                                                            <div class="tree-node border-indigo-200 bg-indigo-50">2</div>
                                                            <div class="tree-leaf mt-2">112</div>
                                                        </li>
                                                    </ul>
                                                </li>
                                                <li>
                                                    <div class="tree-node border-indigo-300 bg-indigo-50">2</div>
                                                    <ul>
                                                        <li>
                                                            <div class="tree-node border-blue-200 bg-blue-50">1</div>
                                                            <div class="tree-leaf mt-2">121</div>
                                                        </li>
                                                        <li>
                                                            <div class="tree-node border-indigo-200 bg-indigo-50">2</div>
                                                            <div class="tree-leaf mt-2">122</div>
                                                        </li>
                                                    </ul>
                                                </li>
                                            </ul>
                                        </li>
                                        <!-- Branch 2 (Now Fully Expanded) -->
                                        <li>
                                            <div class="tree-node border-indigo-400 bg-indigo-50 text-indigo-800">2</div>
                                            <ul>
                                                <li>
                                                    <div class="tree-node border-blue-300 bg-blue-50">1</div>
                                                    <ul>
                                                        <li>
                                                            <div class="tree-node border-blue-200 bg-blue-50">1</div>
                                                            <div class="tree-leaf mt-2">211</div>
                                                        </li>
                                                        <li>
                                                            <div class="tree-node border-indigo-200 bg-indigo-50">2</div>
                                                            <div class="tree-leaf mt-2">212</div>
                                                        </li>
                                                    </ul>
                                                </li>
                                                <li>
                                                    <div class="tree-node border-indigo-300 bg-indigo-50">2</div>
                                                    <ul>
                                                        <li>
                                                            <div class="tree-node border-blue-200 bg-blue-50">1</div>
                                                            <div class="tree-leaf mt-2">221</div>
                                                        </li>
                                                        <li>
                                                            <div class="tree-node border-indigo-200 bg-indigo-50">2</div>
                                                            <div class="tree-leaf mt-2">222</div>
                                                        </li>
                                                    </ul>
                                                </li>
                                            </ul>
                                        </li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 5,
            title: "Дерево игры",
            render: () => `
                <div class="p-6 h-full flex flex-col slide-enter overflow-y-auto">
                    <h2 class="text-2xl font-bold text-indigo-900 mb-2">Дерево игры (Стратегия)</h2>
                    <div class="bg-orange-50 p-4 rounded-lg border border-orange-200 mb-4 text-sm shrink-0">
                        <p><strong>Игра:</strong> 5 спичек. Брать 1 или 2. Выигрывает тот, кто оставит 1 спичку.</p>
                        <p class="mt-1">Дерево показывает ходы игроков. Мы ищем путь к победе.</p>
                    </div>

                    <div class="flex flex-col md:flex-row gap-6 flex-1 min-h-0">
                        <!-- Left Column: Simulation -->
                        <div class="flex flex-col items-center justify-start space-y-4 md:w-1/3 bg-white p-4 rounded-xl shadow border border-slate-100">
                            <h3 class="text-lg font-bold mb-2">Симуляция хода</h3>
                            <div class="flex justify-center gap-2 mb-4" id="matches-container">
                                <div class="w-2 h-16 bg-yellow-400 border border-yellow-600 rounded-full shadow-sm"></div>
                                <div class="w-2 h-16 bg-yellow-400 border border-yellow-600 rounded-full shadow-sm"></div>
                                <div class="w-2 h-16 bg-yellow-400 border border-yellow-600 rounded-full shadow-sm"></div>
                                <div class="w-2 h-16 bg-yellow-400 border border-yellow-600 rounded-full shadow-sm"></div>
                                <div class="w-2 h-16 bg-yellow-400 border border-yellow-600 rounded-full shadow-sm"></div>
                            </div>
                            <div class="text-slate-600 mb-2 text-sm text-center">В куче 5 спичек. Ваш ход?</div>
                            <div class="flex justify-center gap-4">
                                <button onclick="app.playMatchGame(1)" class="px-4 py-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-800 rounded font-bold transition">Взять 1</button>
                                <button onclick="app.playMatchGame(2)" class="px-4 py-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-800 rounded font-bold transition">Взять 2</button>
                            </div>
                            <div id="game-feedback" class="mt-4 text-sm font-bold min-h-[3rem] text-center text-transparent transition-all">Feedback</div>
                        </div>

                        <!-- Right Column: Game Tree Visualization -->
                        <div class="md:w-2/3 bg-slate-50 p-4 rounded-xl shadow-inner border border-slate-200 overflow-x-auto flex justify-center">
                            <div class="tf-tree text-xs">
                                <ul>
                                    <li>
                                        <div class="bg-indigo-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold shadow ring-4 ring-indigo-200 z-10 relative">5</div>
                                        <span class="text-[10px] text-indigo-800 font-bold mt-1 bg-indigo-100 px-2 rounded">Вы (Начало)</span>
                                        <ul>
                                            <!-- Path 1: Take 1 -->
                                            <li>
                                                <span class="move-label">Взять 1 (-1)</span>
                                                <div class="bg-green-100 text-green-800 border-2 border-green-500 rounded-full w-8 h-8 flex items-center justify-center font-bold z-10 relative">4</div>
                                                <span class="text-[10px] text-slate-500 mt-1">Соперник</span>
                                                <ul>
                                                    <li>
                                                        <span class="move-label">Взять 1 (-1)</span>
                                                        <div class="bg-white border border-slate-300 rounded-full w-8 h-8 flex items-center justify-center mt-2">3</div>
                                                        <span class="text-[10px] text-slate-400">Вы</span>
                                                        <div class="bg-green-50 text-green-700 rounded px-1 mt-1 font-bold border border-green-200">Берете 2 &rarr; 1 (Победа)</div>
                                                    </li>
                                                    <li>
                                                        <span class="move-label">Взять 2 (-2)</span>
                                                        <div class="bg-white border border-slate-300 rounded-full w-8 h-8 flex items-center justify-center mt-2">2</div>
                                                        <span class="text-[10px] text-slate-400">Вы</span>
                                                        <div class="bg-green-50 text-green-700 rounded px-1 mt-1 font-bold border border-green-200">Берете 1 &rarr; 1 (Победа)</div>
                                                    </li>
                                                </ul>
                                            </li>
                                            <!-- Path 2: Take 2 -->
                                            <li>
                                                <span class="move-label">Взять 2 (-2)</span>
                                                <div class="bg-red-100 text-red-800 border-2 border-red-500 rounded-full w-8 h-8 flex items-center justify-center font-bold z-10 relative">3</div>
                                                <span class="text-[10px] text-slate-500 mt-1">Соперник</span>
                                                <ul>
                                                    <li>
                                                        <span class="move-label">Берет 2 (-2)</span>
                                                        <div class="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mt-2 shadow">1</div>
                                                        <div class="text-red-600 font-bold text-[10px] mt-1">Вы проиграли</div>
                                                    </li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 6,
            title: "Задачи",
            render: () => `
                <div class="p-6 h-full overflow-y-auto slide-enter">
                    <h2 class="text-2xl font-bold text-indigo-900 mb-6 text-center">Попробуйте решить!</h2>
                    
                    <div class="space-y-6 max-w-4xl mx-auto pb-8">
                        
                        <!-- Task 1 -->
                        <div class="bg-white rounded-xl shadow border border-slate-100 overflow-hidden">
                            <div class="bg-indigo-50 p-4 border-b border-indigo-100 flex justify-between items-center">
                                <h3 class="font-bold text-indigo-900">Задача №1: Слова</h3>
                                <span class="material-symbols-outlined text-indigo-300">abc</span>
                            </div>
                            <div class="p-4">
                                <p class="mb-4 text-slate-700">Сколько слов длины 2 можно составить из букв <strong>{А, Б, В}</strong>?</p>
                                <div class="bg-slate-50 p-4 rounded mb-4 hidden border border-slate-200 overflow-x-auto" id="ans-1">
                                    <p class="font-bold text-green-600 mb-2">Ответ: 9 вариантов</p>
                                    <div class="tf-tree text-xs">
                                        <ul>
                                            <li>
                                                <div class="bg-gray-800 text-white px-2 rounded">Старт</div>
                                                <ul>
                                                    <li><div class="tree-node bg-white border-gray-300">А</div>
                                                        <ul>
                                                            <li><div class="tree-leaf mt-1">АА</div></li>
                                                            <li><div class="tree-leaf mt-1">АБ</div></li>
                                                            <li><div class="tree-leaf mt-1">АВ</div></li>
                                                        </ul>
                                                    </li>
                                                    <li><div class="tree-node bg-white border-gray-300">Б</div>
                                                        <ul>
                                                            <li><div class="tree-leaf mt-1">БА</div></li>
                                                            <li><div class="tree-leaf mt-1">ББ</div></li>
                                                            <li><div class="tree-leaf mt-1">БВ</div></li>
                                                        </ul>
                                                    </li>
                                                    <li><div class="tree-node bg-white border-gray-300">В</div>
                                                        <ul>
                                                            <li><div class="tree-leaf mt-1">ВА</div></li>
                                                            <li><div class="tree-leaf mt-1">ВБ</div></li>
                                                            <li><div class="tree-leaf mt-1">ВВ</div></li>
                                                        </ul>
                                                    </li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <button onclick="document.getElementById('ans-1').classList.toggle('hidden')" class="text-sm text-indigo-600 font-bold hover:underline">Показать/Скрыть ответ с решением</button>
                            </div>
                        </div>

                        <!-- Task 2 -->
                        <div class="bg-white rounded-xl shadow border border-slate-100 overflow-hidden">
                            <div class="bg-indigo-50 p-4 border-b border-indigo-100 flex justify-between items-center">
                                <h3 class="font-bold text-indigo-900">Задача №2: Светофор (без повтора подряд)</h3>
                                <span class="material-symbols-outlined text-indigo-300">traffic</span>
                            </div>
                            <div class="p-4">
                                <p class="mb-4 text-slate-700">Длина 3. Сигналы: К, Ж, З. <strong>Запрещено:</strong> КЖ и ЖК рядом. Постройте дерево (фрагмент).</p>
                                <div class="bg-slate-50 p-4 rounded mb-4 hidden border border-slate-200 overflow-x-auto" id="ans-2">
                                    <p class="font-bold text-green-600 mb-2">Ответ: 17 (Ниже показано дерево для длины 2)</p>
                                    <div class="tf-tree text-xs">
                                        <ul>
                                            <li>
                                                <div class="bg-gray-800 text-white px-2 rounded">Старт</div>
                                                <ul>
                                                    <!-- Branch K -->
                                                    <li><div class="tree-node bg-red-100 border-red-400 text-red-800">К</div>
                                                        <ul>
                                                            <li><div class="tree-leaf mt-1 bg-red-50">КК</div></li>
                                                            <li><div class="tree-leaf mt-1 bg-gray-200 text-gray-400 line-through decoration-red-500">КЖ</div></li>
                                                            <li><div class="tree-leaf mt-1 bg-green-50">КЗ</div></li>
                                                        </ul>
                                                    </li>
                                                    <!-- Branch Zh -->
                                                    <li><div class="tree-node bg-yellow-100 border-yellow-400 text-yellow-800">Ж</div>
                                                        <ul>
                                                            <li><div class="tree-leaf mt-1 bg-gray-200 text-gray-400 line-through decoration-red-500">ЖК</div></li>
                                                            <li><div class="tree-leaf mt-1 bg-yellow-50">ЖЖ</div></li>
                                                            <li><div class="tree-leaf mt-1 bg-green-50">ЖЗ</div></li>
                                                        </ul>
                                                    </li>
                                                    <!-- Branch Z -->
                                                    <li><div class="tree-node bg-green-100 border-green-400 text-green-800">З</div>
                                                        <ul>
                                                            <li><div class="tree-leaf mt-1 bg-red-50">ЗК</div></li>
                                                            <li><div class="tree-leaf mt-1 bg-yellow-50">ЗЖ</div></li>
                                                            <li><div class="tree-leaf mt-1 bg-green-50">ЗЗ</div></li>
                                                        </ul>
                                                    </li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </div>
                                    <p class="text-xs text-slate-500 mt-2">Для длины 3 продолжаем ветки, исключая запрещенные сочетания.</p>
                                </div>
                                <button onclick="document.getElementById('ans-2').classList.toggle('hidden')" class="text-sm text-indigo-600 font-bold hover:underline">Показать/Скрыть ответ с решением</button>
                            </div>
                        </div>

                        <!-- Task 3 -->
                        <div class="bg-white rounded-xl shadow border border-slate-100 overflow-hidden">
                            <div class="bg-indigo-50 p-4 border-b border-indigo-100 flex justify-between items-center">
                                <h3 class="font-bold text-indigo-900">Задача №3: Игра (6 спичек)</h3>
                                <span class="material-symbols-outlined text-indigo-300">casino</span>
                            </div>
                            <div class="p-4">
                                <p class="mb-4 text-slate-700">Кучка из 6 спичек. Ход: 1 или 2. Выигрывает тот, кто оставит 1 спичку. Кто выиграет и какой первый ход?</p>
                                <div class="bg-slate-50 p-4 rounded mb-4 hidden border border-slate-200 overflow-x-auto" id="ans-3">
                                    <p class="font-bold text-green-600 mb-2">Ответ: Первый игрок (Ход: -2)</p>
                                    <div class="tf-tree text-xs">
                                        <ul>
                                            <li>
                                                <div class="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold relative z-10">6</div>
                                                <span class="text-[10px] font-bold mt-1">Игрок 1</span>
                                                <ul>
                                                    <li>
                                                        <span class="move-label">-1</span>
                                                        <div class="bg-red-100 border-red-400 text-red-800 rounded-full w-8 h-8 flex items-center justify-center font-bold z-10 relative">5</div>
                                                        <span class="text-[10px] mt-1">Игрок 2</span>
                                                        <div class="text-[10px] bg-red-50 text-red-600 p-1 rounded mt-1 border border-red-200">Выигрышная для Игрок 2<br>(он сделает -1 и оставит 4)</div>
                                                    </li>
                                                    <li>
                                                        <span class="move-label">-2</span>
                                                        <div class="bg-green-100 border-green-400 text-green-800 rounded-full w-8 h-8 flex items-center justify-center font-bold z-10 relative">4</div>
                                                        <span class="text-[10px] mt-1">Игрок 2</span>
                                                        <ul>
                                                             <li>
                                                                <span class="move-label">-1</span>
                                                                <div class="bg-white border-slate-300 rounded-full w-6 h-6 flex items-center justify-center mt-2">3</div>
                                                                <span class="text-[9px] text-gray-500">Игрок 1 &rarr; -2 &rarr; 1 (Win)</span>
                                                             </li>
                                                             <li>
                                                                <span class="move-label">-2</span>
                                                                <div class="bg-white border-slate-300 rounded-full w-6 h-6 flex items-center justify-center mt-2">2</div>
                                                                <span class="text-[9px] text-gray-500">Игрок 1 &rarr; -1 &rarr; 1 (Win)</span>
                                                             </li>
                                                        </ul>
                                                        <div class="text-[10px] bg-green-50 text-green-600 p-1 rounded mt-1 border border-green-200 font-bold">Выигрышная стратегия!</div>
                                                    </li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <button onclick="document.getElementById('ans-3').classList.toggle('hidden')" class="text-sm text-indigo-600 font-bold hover:underline">Показать/Скрыть ответ с решением</button>
                            </div>
                        </div>

                    </div>
                </div>
            `
        },
        {
            id: 7,
            title: "Итоги",
            render: () => `
                <div class="flex flex-col items-center justify-center h-full text-center p-6 slide-enter">
                    <span class="material-symbols-outlined text-6xl text-indigo-300 mb-4">school</span>
                    <h2 class="text-3xl font-bold text-indigo-900 mb-6">Урок пройден!</h2>
                    <ul class="text-left max-w-lg space-y-3 text-lg text-slate-700 mb-8">
                        <li class="flex items-start"><span class="material-symbols-outlined text-green-500 mr-2">check</span> Дерево — граф без циклов.</li>
                        <li class="flex items-start"><span class="material-symbols-outlined text-green-500 mr-2">check</span> Дерево вариантов помогает перебрать все исходы.</li>
                        <li class="flex items-start"><span class="material-symbols-outlined text-green-500 mr-2">check</span> Используется в теории игр для поиска стратегий.</li>
                    </ul>
                    <button onclick="app.switchMode('quiz-intro')" class="px-8 py-3 bg-indigo-600 text-white rounded-full font-bold shadow-lg hover:bg-indigo-700 transition animate-bounce">
                        Перейти к тесту
                    </button>
                </div>
            `
        }
    ];

    const quizQuestions = [
        {
            id: 1,
            text: "Что такое дерево в информатике?",
            options: [
                "Граф, в котором есть циклы",
                "Связный граф без циклов",
                "Просто набор точек",
                "Таблица данных"
            ],
            correct: 1
        },
        {
            id: 2,
            text: "Сколько путей существует между любыми двумя вершинами дерева?",
            options: [
                "Ровно один",
                "Два или больше",
                "Ни одного",
                "Зависит от дерева"
            ],
            correct: 0
        },
        {
            id: 3,
            text: "Как называется вершина дерева, у которой нет потомков?",
            options: [
                "Корень",
                "Ствол",
                "Лист",
                "Ветка"
            ],
            correct: 2
        },
        {
            id: 4,
            text: "Сколько трехзначных чисел можно составить из цифр 1 и 2? (Формула N^k)",
            options: [
                "6",
                "8",
                "9",
                "12"
            ],
            correct: 1 // 2^3 = 8
        },
        {
            id: 5,
            text: "В игре со спичками (оставить 1 для победы), если в куче 2 спички, это выигрышная позиция?",
            options: [
                "Да, можно выиграть одним ходом",
                "Нет, это проигрыш",
                "Зависит от соперника"
            ],
            correct: 0
        }
    ];

    // --- Application Controller ---
    const app = {
        state: {
            mode: 'lesson', // lesson, quiz-intro, quiz-active, quiz-result
            currentSlide: 0,
            quiz: {
                name: '',
                surname: '',
                currentQuestion: 0,
                score: 0,
                startTime: null,
                endTime: null,
                timerInterval: null
            }
        },

        init() {
            this.render();
        },

        switchMode(mode) {
            this.state.mode = mode;
            if (mode === 'quiz-intro') {
                this.state.quiz.score = 0;
                this.state.quiz.currentQuestion = 0;
            }
            this.render();
        },

        // Lesson Logic
        nextSlide() {
            if (this.state.currentSlide < lessonData.length - 1) {
                this.state.currentSlide++;
                this.render();
            }
        },
        prevSlide() {
            if (this.state.currentSlide > 0) {
                this.state.currentSlide--;
                this.render();
            }
        },
        showTooltip(type) {
            const box = document.getElementById('tree-info');
            box.classList.remove('opacity-0', 'translate-y-4');
            // Reset base classes to ensure z-50 is always there
            const baseClasses = "absolute bottom-4 z-50 p-3 rounded-lg border shadow-xl text-sm text-center max-w-xs transition-all duration-300 mx-4";
            
            if (type === 'root') {
                box.innerText = "Корень: Самая верхняя вершина (уровень 0). У нее нет предков.";
                box.className = baseClasses + " bg-indigo-100 text-indigo-900 border-indigo-200";
            } else if (type === 'leaf') {
                box.innerText = "Лист: Вершина, у которой нет потомков. Конечный узел.";
                box.className = baseClasses + " bg-emerald-100 text-emerald-900 border-emerald-200";
            } else {
                box.innerText = "Узел: Элемент дерева. Может иметь предков и потомков.";
                box.className = baseClasses + " bg-white text-slate-700";
            }
        },
        playMatchGame(take) {
            const feedback = document.getElementById('game-feedback');
            const container = document.getElementById('matches-container');
            feedback.classList.remove('text-transparent');
            
            if (take === 1) {
                feedback.className = "mt-4 text-sm font-bold text-center text-green-600";
                feedback.innerText = "Отлично! Вы оставили 4 спички.\nЭто выигрышная позиция (для вас).";
                // Visual update
                container.innerHTML = '';
                for(let i=0; i<4; i++) container.innerHTML += `<div class="w-2 h-16 bg-gray-300 rounded-full"></div>`;
                container.innerHTML += `<div class="w-2 h-16 bg-red-200 opacity-50 rounded-full"></div>`; // Taken
            } else {
                feedback.className = "mt-4 text-sm font-bold text-center text-red-500";
                feedback.innerText = "Ошибка! Осталось 3.\nСоперник заберет 2 и выиграет (оставит 1).";
                // Visual update
                container.innerHTML = '';
                for(let i=0; i<3; i++) container.innerHTML += `<div class="w-2 h-16 bg-gray-300 rounded-full"></div>`;
                container.innerHTML += `<div class="w-2 h-16 bg-red-200 opacity-50 rounded-full"></div><div class="w-2 h-16 bg-red-200 opacity-50 rounded-full"></div>`;
            }
        },

        // Quiz Logic
        startQuiz() {
            const name = document.getElementById('input-name').value;
            const surname = document.getElementById('input-surname').value;
            if (!name || !surname) {
                alert("Пожалуйста, введите имя и фамилию.");
                return;
            }
            this.state.quiz.name = name;
            this.state.quiz.surname = surname;
            this.state.quiz.startTime = new Date();
            this.switchMode('quiz-active');
            this.startTimer();
        },
        startTimer() {
            if(this.state.quiz.timerInterval) clearInterval(this.state.quiz.timerInterval);
            
            const updateTimer = () => {
                 const now = new Date();
                const diff = Math.floor((now - this.state.quiz.startTime) / 1000);
                const m = Math.floor(diff / 60).toString().padStart(2, '0');
                const s = (diff % 60).toString().padStart(2, '0');
                if(document.getElementById('quiz-timer')) {
                    document.getElementById('quiz-timer').innerText = `${m}:${s}`;
                }
            };
            
            updateTimer(); // run immediately
            this.state.quiz.timerInterval = setInterval(updateTimer, 1000);
        },
        submitAnswer(optionIndex) {
            const currentQ = quizQuestions[this.state.quiz.currentQuestion];
            if (optionIndex === currentQ.correct) {
                this.state.quiz.score++;
            }

            if (this.state.quiz.currentQuestion < quizQuestions.length - 1) {
                this.state.quiz.currentQuestion++;
                this.render(); // Re-render for next question
            } else {
                this.finishQuiz();
            }
        },
        finishQuiz() {
            clearInterval(this.state.quiz.timerInterval);
            this.state.quiz.endTime = new Date();
            this.switchMode('quiz-result');
        },

        // Render Logic
        render() {
            const content = document.getElementById('content-area');
            const footer = document.getElementById('lesson-footer');
            const headerBtnLesson = document.getElementById('btn-lesson');
            const headerBtnQuiz = document.getElementById('btn-quiz');

            // Toggle Header Active States
            if(this.state.mode === 'lesson') {
                headerBtnLesson.classList.replace('bg-indigo-700', 'bg-indigo-800'); // Active
                headerBtnLesson.classList.add('ring-2', 'ring-offset-2', 'ring-indigo-500');
                headerBtnQuiz.classList.remove('bg-indigo-800', 'ring-2', 'ring-offset-2', 'ring-indigo-500');
            } else {
                headerBtnQuiz.classList.add('bg-indigo-800', 'ring-2', 'ring-offset-2', 'ring-indigo-500');
                headerBtnLesson.classList.remove('bg-indigo-800', 'ring-2', 'ring-offset-2', 'ring-indigo-500');
            }

            if (this.state.mode === 'lesson') {
                // Render Lesson Slide
                footer.classList.remove('hidden');
                const slide = lessonData[this.state.currentSlide];
                content.innerHTML = slide.render();
                
                // Update Footer UI
                document.getElementById('slide-indicator').innerText = `${this.state.currentSlide + 1} / ${lessonData.length}`;
                document.getElementById('prev-btn').disabled = this.state.currentSlide === 0;
                document.getElementById('next-btn').disabled = this.state.currentSlide === lessonData.length - 1;
                
                // Style disabled buttons
                if(this.state.currentSlide === 0) document.getElementById('prev-btn').classList.add('opacity-50', 'cursor-not-allowed');
                else document.getElementById('prev-btn').classList.remove('opacity-50', 'cursor-not-allowed');
                
                if(this.state.currentSlide === lessonData.length - 1) document.getElementById('next-btn').classList.add('opacity-50', 'cursor-not-allowed');
                else document.getElementById('next-btn').classList.remove('opacity-50', 'cursor-not-allowed');

            } else if (this.state.mode === 'quiz-intro') {
                footer.classList.add('hidden');
                content.innerHTML = `
                    <div class="flex flex-col items-center justify-center h-full p-6 slide-enter">
                        <div class="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-slate-100">
                            <h2 class="text-2xl font-bold text-center text-indigo-900 mb-6">Проверка знаний</h2>
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-sm font-medium text-slate-700 mb-1">Имя</label>
                                    <input type="text" id="input-name" class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="Иван">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-slate-700 mb-1">Фамилия</label>
                                    <input type="text" id="input-surname" class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="Иванов">
                                </div>
                                <div class="bg-yellow-50 p-3 rounded text-sm text-yellow-800 flex items-start">
                                    <span class="material-symbols-outlined text-base mr-2">timer</span>
                                    Таймер запустится автоматически после нажатия кнопки.
                                </div>
                                <button onclick="app.startQuiz()" class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition shadow-lg mt-4">
                                    Приступить к тесту
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            } else if (this.state.mode === 'quiz-active') {
                footer.classList.add('hidden');
                const q = quizQuestions[this.state.quiz.currentQuestion];
                const progress = ((this.state.quiz.currentQuestion) / quizQuestions.length) * 100;
                
                content.innerHTML = `
                    <div class="flex flex-col h-full bg-slate-50">
                        <!-- Quiz Header -->
                        <div class="bg-white p-4 shadow-sm flex justify-between items-center z-10 shrink-0">
                            <div class="text-sm font-bold text-slate-500">Вопрос ${this.state.quiz.currentQuestion + 1} из ${quizQuestions.length}</div>
                            <div class="flex items-center text-indigo-600 font-mono font-bold bg-indigo-50 px-3 py-1 rounded">
                                <span class="material-symbols-outlined text-lg mr-1">timer</span>
                                <span id="quiz-timer">00:00</span>
                            </div>
                        </div>
                        <!-- Progress Bar -->
                        <div class="w-full bg-slate-200 h-1.5 shrink-0">
                            <div class="bg-indigo-500 h-1.5 transition-all duration-300" style="width: ${progress}%"></div>
                        </div>

                        <!-- Question Card -->
                        <div class="flex-1 flex items-center justify-center p-6 slide-enter overflow-y-auto">
                            <div class="w-full max-w-2xl">
                                <h2 class="text-xl sm:text-2xl font-bold text-slate-800 mb-8 leading-snug">${q.text}</h2>
                                <div class="grid gap-3">
                                    ${q.options.map((opt, idx) => `
                                        <button onclick="app.submitAnswer(${idx})" class="text-left p-4 rounded-xl border-2 border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 transition font-medium text-slate-700 group flex items-center">
                                            <div class="w-8 h-8 rounded-full bg-white border-2 border-slate-300 group-hover:border-indigo-500 mr-4 flex items-center justify-center text-xs font-bold text-slate-400 group-hover:text-indigo-600 transition">
                                                ${String.fromCharCode(65 + idx)}
                                            </div>
                                            ${opt}
                                        </button>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            } else if (this.state.mode === 'quiz-result') {
                footer.classList.add('hidden');
                const score = this.state.quiz.score;
                const total = quizQuestions.length;
                const percentage = (score / total) * 100;
                
                let grade = 2;
                let color = 'text-red-500';
                let message = 'Нужно повторить материал.';
                
                if (percentage >= 80) { grade = 5; color = 'text-green-500'; message = 'Отличная работа!'; }
                else if (percentage >= 60) { grade = 4; color = 'text-blue-500'; message = 'Хороший результат.'; }
                else if (percentage >= 40) { grade = 3; color = 'text-orange-500'; message = 'Удовлетворительно.'; }

                const timeSpent = Math.floor((this.state.quiz.endTime - this.state.quiz.startTime) / 1000);
                const minutes = Math.floor(timeSpent / 60);
                const seconds = timeSpent % 60;

                content.innerHTML = `
                    <div class="flex flex-col items-center justify-center h-full p-6 slide-enter">
                        <div class="bg-white p-8 rounded-3xl shadow-2xl max-w-lg w-full text-center border border-slate-100">
                            <div class="w-20 h-20 rounded-full bg-slate-50 mx-auto flex items-center justify-center mb-4 text-4xl shadow-inner">
                                ${percentage >= 60 ? '🏆' : '📚'}
                            </div>
                            <h2 class="text-2xl font-bold text-slate-800 mb-2">${this.state.quiz.surname} ${this.state.quiz.name}</h2>
                            <p class="text-slate-500 mb-6">Тест завершен за ${minutes} мин ${seconds} сек</p>
                            
                            <div class="grid grid-cols-2 gap-4 mb-8">
                                <div class="bg-slate-50 p-4 rounded-xl">
                                    <div class="text-sm text-slate-400 font-bold uppercase">Баллы</div>
                                    <div class="text-3xl font-black text-slate-700">${score}/${total}</div>
                                </div>
                                <div class="bg-slate-50 p-4 rounded-xl">
                                    <div class="text-sm text-slate-400 font-bold uppercase">Оценка</div>
                                    <div class="text-3xl font-black ${color}">${grade}</div>
                                </div>
                            </div>

                            <p class="text-lg font-medium text-slate-700 mb-8">${message}</p>

                            <div class="flex flex-col sm:flex-row gap-3 justify-center">
                                <button onclick="app.switchMode('lesson')" class="px-6 py-3 border-2 border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition">
                                    Вернуться к уроку
                                </button>
                                <button onclick="app.switchMode('quiz-intro')" class="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition shadow">
                                    Попробовать снова
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }
        }
    };

    // Initialize App
    document.addEventListener('DOMContentLoaded', () => {
        app.init();
    });
