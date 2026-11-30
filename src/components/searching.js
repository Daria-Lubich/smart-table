import { rules, createComparison } from "../lib/compare.js";

export function initSearching(searchField) {
    // @todo: #5.1 — настроить компаратор
    // 1. Создаем компаратор только с правилом skipEmptyTargetValues.
    // Это правило говорит: "Если строка поиска пустая, считаем все записи подходящими".
    // Мы НЕ используем defaultRules целиком, как сказано в задании.
    const compare = createComparison([rules.skipEmptyTargetValues]);

    // 2. Создаем правило поиска по нескольким полям.
    // Аргументы: имя поля ввода, список колонок для поиска, чувствительность к регистру (false = без учета регистра).
    const searchRule = rules.searchMultipleFields(
        searchField, 
        ['date', 'customer', 'seller'], 
        false
    );

    return (data, state, action) => {
        // @todo: #5.2 — применить компаратор
        
        // Получаем текущее значение из поля поиска из состояния формы
        const query = state[searchField];

        // Если пользователь ничего не ввел, возвращаем все данные сразу (оптимизация)
        // Хотя compare с правилом skipEmptyTargetValues тоже это сделает, 
        // явная проверка ускоряет работу.
        if (!query) {
            return data;
        }

        // Фильтруем данные: оставляем только те строки, которые проходят проверку searchRule
        return data.filter(row => {
            // searchRule возвращает true, если текст найден в одной из указанных колонок
            return searchRule(query, row);
        });
    };
} 