import { test, expect } from '@playwright/test';
import { TodoPagePOM } from '../pom/todoPagePOM';

test.describe('Очистка выполненных задач', () => {
    let todoPagePOM: TodoPagePOM;

    test.beforeEach(async ({ page }) => {
        todoPagePOM = new TodoPagePOM(page);
        await page.goto('/');
    });

    test('есть выполненные задачи, нажать "Очистить выполненные", все выполненные задачи удаляются', async () => {
        await todoPagePOM.addTask('Активная задача');
        await todoPagePOM.addTask('Завершённая задача');

        const completedId = await todoPagePOM.getTaskIdByTitle('Завершённая задача');
        await todoPagePOM.toggleTaskStatusById(completedId);

        await todoPagePOM.clearCompletedTasks();

        // Завершённая удалена
        await expect(todoPagePOM.getTaskTitle(completedId)).not.toBeVisible();

        // Активная осталась
        const activeId = await todoPagePOM.getTaskIdByTitle('Активная задача');
        await expect(todoPagePOM.getTaskTitle(activeId)).toBeVisible();
    });

    test('нет выполненных задач, кнопка "Очистить выполненные" отключена', async () => {
        await todoPagePOM.addTask('Активная задача');

        await expect(todoPagePOM.clearCompletedButton).toBeDisabled();
    });

    test('есть выполненные задачи, кнопка "Очистить выполненные" активна', async () => {
        await todoPagePOM.addTask('Завершённая задача');

        const completedId = await todoPagePOM.getTaskIdByTitle('Завершённая задача');
        await todoPagePOM.toggleTaskStatusById(completedId);

        await expect(todoPagePOM.clearCompletedButton).toBeEnabled();
    });

    test('удалить все выполненные, список активных задач остаётся без изменений', async () => {
        await todoPagePOM.addTask('Остаться 1');
        await todoPagePOM.addTask('Остаться 2');
        await todoPagePOM.addTask('Удалить');

        const removeId = await todoPagePOM.getTaskIdByTitle('Удалить');
        await todoPagePOM.toggleTaskStatusById(removeId);

        await todoPagePOM.clearCompletedTasks();

        const id1 = await todoPagePOM.getTaskIdByTitle('Остаться 1');
        const id2 = await todoPagePOM.getTaskIdByTitle('Остаться 2');

        await expect(todoPagePOM.getTaskTitle(id1)).toBeVisible();
        await expect(todoPagePOM.getTaskTitle(id2)).toBeVisible();
        await expect(todoPagePOM.getTaskTitle(removeId)).not.toBeVisible();
    });

    test('все задачи выполнены, нажать "Очистить выполненные", список становится пустым и отображается "Нет задач"', async () => {
        await todoPagePOM.addTask('Задача 1');
        await todoPagePOM.addTask('Задача 2');

        const id1 = await todoPagePOM.getTaskIdByTitle('Задача 1');
        const id2 = await todoPagePOM.getTaskIdByTitle('Задача 2');

        await todoPagePOM.toggleTaskStatusById(id1);
        await todoPagePOM.toggleTaskStatusById(id2);

        await todoPagePOM.clearCompletedTasks();

        await expect(todoPagePOM.emptyMessage).toBeVisible();
        await expect(todoPagePOM.emptyMessage).toHaveText('Нет задач');
    });
});