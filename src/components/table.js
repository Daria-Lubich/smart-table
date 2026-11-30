import { cloneTemplate } from "../lib/utils.js";

/**
 * Инициализирует таблицу и вызывает коллбэк при любых изменениях и нажатиях на кнопки
 *
 * @param {Object} settings
 * @param {(action: HTMLButtonElement | undefined) => void} onAction
 * @returns {{container: Node, elements: *, render: render}}
 */
export function initTable(settings, onAction) {
  const { tableTemplate, rowTemplate, before, after } = settings;
  const root = cloneTemplate(tableTemplate);

  // @todo: #1.2 —  вывести дополнительные шаблоны до и после таблицы
  // Шаблоны «до» таблицы — в обратном порядке
  before.reverse().forEach((subName) => {
    root[subName] = cloneTemplate(subName); // клонируем шаблон и сохраняем в root
    root.container.prepend(root[subName].container); // вставляем перед таблицей
  });

  // Шаблоны «после» таблицы — в прямом порядке
  after.forEach((subName) => {
    root[subName] = cloneTemplate(subName); // клонируем шаблон и сохраняем в root
    root.container.append(root[subName].container); // вставляем после таблицы
  });

  // @todo: #1.3 — обработать события и вызвать onAction()
  root.container.addEventListener("change", (e) => {
    onAction();
  });

  root.container.addEventListener("reset", (e) => {
    setTimeout(() => onAction(), 0);
  });

  root.container.addEventListener("submit", (e) => {
    e.preventDefault();
    onAction(e.submitter);
  });

  const render = (data) => {
    // @todo: #1.1 — преобразовать данные в массив строк на основе шаблона rowTemplate
    const nextRows = data.map((item) => {
      // Клонируем шаблон строки — получаем объект с контейнером и элементами
      const row = cloneTemplate(rowTemplate);

      // Динамически заполняем ячейки: перебираем все ключи текущего объекта данных
      Object.keys(item).forEach((key) => {
        if (row.elements[key]) {
          row.elements[key].textContent = item[key];
        }
      });

      // Возвращаем контейнер строки — он попадёт в массив nextRows
      return row.container;
    });

    // Очищаем текущую область строк и вставляем новые элементы
    root.elements.rows.replaceChildren(...nextRows);

    
  };
  return { ...root, render };
}
