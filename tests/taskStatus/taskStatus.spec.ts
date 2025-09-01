import { test, expect } from '@playwright/test';
import { TodoPagePOM } from '../pom/todoPagePOM';

test.describe('Изменение статуса задачи', () => {
    let todoPagePOM: TodoPagePOM;

    test.beforeEach(async ({ page }) => {
        todoPagePOM = new TodoPagePOM(page);
        await page.goto('/');
    });

    test('задача создана как active, отметить как выполненная, статус меняется на completed, текст зачёркивается и становится прозрачным', async () => {
        await todoPagePOM.addTask('Задача для завершения');

        const taskId = await todoPagePOM.getTaskIdByTitle('Задача для завершения');

        await todoPagePOM.toggleTaskStatusById(taskId);

        const taskTitle = todoPagePOM.getTaskTitle(taskId);

        await expect(taskTitle).toHaveCSS('text-decoration-line', 'line-through');
        await expect(taskTitle).toHaveCSS('opacity', '0.6');
        await expect(todoPagePOM.getTaskCheckbox(taskId)).toBeChecked();
    });

    test('задача в статусе completed, снять отметку, статус меняется на active, текст отображается нормально', async () => {
        await todoPagePOM.addTask('Задача для снятия');
        const taskId = await todoPagePOM.getTaskIdByTitle('Задача для снятия');

        // Сделаем completed
        await todoPagePOM.toggleTaskStatusById(taskId);

        // Теперь вернём в active
        await todoPagePOM.toggleTaskStatusById(taskId);

        const taskTitle = todoPagePOM.getTaskTitle(taskId);

        await expect(taskTitle).not.toHaveCSS('text-decoration-line', 'line-through');
        await expect(taskTitle).toHaveCSS('opacity', '1');
        await expect(todoPagePOM.getTaskCheckbox(taskId)).not.toBeChecked();
    });

    test('несколько задач, отметить одну как выполненную, только она получает стили completed', async () => {
        await todoPagePOM.addTask('Активная задача');
        await todoPagePOM.addTask('Завершённая задача');

        const completedId = await todoPagePOM.getTaskIdByTitle('Завершённая задача');
        await todoPagePOM.toggleTaskStatusById(completedId);

        const activeId = await todoPagePOM.getTaskIdByTitle('Активная задача');

        // Завершённая — зачёркнута
        await expect(todoPagePOM.getTaskTitle(completedId)).toHaveCSS('text-decoration-line', 'line-through');
        await expect(todoPagePOM.getTaskTitle(completedId)).toHaveCSS('opacity', '0.6');

        // Активная — без изменений
        await expect(todoPagePOM.getTaskTitle(activeId)).not.toHaveCSS('text-decoration-line', 'line-through');
        await expect(todoPagePOM.getTaskTitle(activeId)).toHaveCSS('opacity', '1');
    });
});