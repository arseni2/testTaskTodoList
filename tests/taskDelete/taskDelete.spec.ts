import { test, expect } from '@playwright/test';
import { TodoPagePOM } from '../pom/todoPagePOM';

test.describe('Удаление задачи', () => {
    let todoPagePOM: TodoPagePOM;

    test.beforeEach(async ({ page }) => {
        todoPagePOM = new TodoPagePOM(page);
        await page.goto('/');
    });

    test('задача добавлена, нажать кнопку удаления, задача исчезает из списка', async () => {
        await todoPagePOM.addTask('Задача для удаления');

        const taskId = await todoPagePOM.getTaskIdByTitle('Задача для удаления');

        await todoPagePOM.deleteTaskById(taskId);

        await expect(todoPagePOM.getTaskTitle(taskId)).not.toBeVisible();
        await expect(todoPagePOM.getTaskCheckbox(taskId)).not.toBeVisible();
        await expect(todoPagePOM.getDeleteButton(taskId)).not.toBeVisible();
    });

    test('в списке несколько задач, удалить одну, остальные остаются', async () => {
        await todoPagePOM.addTask('Остаться 1');
        await todoPagePOM.addTask('Удалить');
        await todoPagePOM.addTask('Остаться 2');

        const taskId = await todoPagePOM.getTaskIdByTitle('Удалить');
        await todoPagePOM.deleteTaskById(taskId);

        // Проверим, что удалилась только одна
        await expect(todoPagePOM.getTaskTitle(taskId)).not.toBeVisible();

        // Остальные — видны
        const id1 = await todoPagePOM.getTaskIdByTitle('Остаться 1');
        const id2 = await todoPagePOM.getTaskIdByTitle('Остаться 2');

        await expect(todoPagePOM.getTaskTitle(id1)).toBeVisible();
        await expect(todoPagePOM.getTaskTitle(id2)).toBeVisible();
    });

    test('удалить задачу по названию, задача больше не отображается в списке', async () => {
        await todoPagePOM.addTask('Удалить по названию');

        await todoPagePOM.deleteTaskByTitle('Удалить по названию');

        await expect(todoPagePOM.page.getByText('Удалить по названию')).not.toBeVisible();
    });

    test('удалить все задачи, список становится пустым и отображается сообщение "Нет задач"', async () => {
        await todoPagePOM.addTask('Задача 1');
        await todoPagePOM.addTask('Задача 2');

        await todoPagePOM.deleteTaskByTitle('Задача 1');
        await todoPagePOM.deleteTaskByTitle('Задача 2');

        await expect(todoPagePOM.emptyMessage).toBeVisible();
        await expect(todoPagePOM.emptyMessage).toHaveText('Нет задач');
    });
});