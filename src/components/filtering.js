import { createComparison, defaultRules } from "../lib/compare.js";

// @todo: #4.3 — настроить компаратор
const compare = createComparison(defaultRules);

export function initFiltering(elements, indexes) {
    // @todo: #4.1 — заполнить выпадающие списки опциями
    Object.keys(indexes).forEach((elementName) => {
        const options = Object.values(indexes[elementName])
            .map(name => {
                // @todo: создать и вернуть тег опции
                const option = document.createElement('option');
                option.value = name;
                option.textContent = name;
                return option;
            });

        elements[elementName].append(...options);
    });

    return (data, state, action) => {
        // @todo: #4.2 — обработать очистку поля
        if (action && action.name === 'clear') {
            const parent = action.parentElement;
            const inputField = parent.querySelector('input[data-field]');
            
            if (inputField) {
                inputField.value = '';
                const fieldName = action.dataset.field;
                state[fieldName] = '';
            }
        }

        // @todo: #4.5 — отфильтровать данные используя компаратор
        return data.filter(row => compare(row, state));
    };
}
