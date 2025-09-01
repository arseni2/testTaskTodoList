import { test, expect } from '@playwright/test';
import { TodoPagePOM } from '../pom/todoPagePOM';

test.describe('Отображение списка задач', () => {
    let todoPagePOM: TodoPagePOM;

    test.beforeEach(async ({ page }) => {
        todoPagePOM = new TodoPagePOM(page);
        await page.goto('/');
    });

    test('список пуст, не добавлять задачи, отображается сообщение "Нет задач"', async () => {
        await expect(todoPagePOM.emptyMessage).toBeVisible();
        await expect(todoPagePOM.emptyMessage).toHaveText('Нет задач');
    });

    test('добавлена одна задача, отобразить список, задача отображается как элемент списка с чекбоксом и кнопкой удаления', async () => {
        await todoPagePOM.addTask('Моя первая задача');

        const taskId = await todoPagePOM.getTaskIdByTitle('Моя первая задача');
        await todoPagePOM.assertTaskRendered(taskId);
    });

    test('добавлены несколько задач, отобразить список, каждая задача имеет чекбокс, текст и кнопку удаления', async () => {
        await todoPagePOM.addTask('Задача 1');
        await todoPagePOM.addTask('Задача 2');

        const taskIds = await todoPagePOM.getAllTaskIds();
        for (const taskId of taskIds) {
            await todoPagePOM.assertTaskRendered(taskId);
        }
    });

    test('список содержит задачи, открыть страницу, список задач отображается под формой', async () => {
        await todoPagePOM.addTask('Задача для проверки позиции');

        const form = todoPagePOM.page.getByTestId('task-form');
        const list = todoPagePOM.taskList;

        const formBox = await form.boundingBox();
        const listBox = await list.boundingBox();

        expect(formBox).not.toBeNull();
        expect(listBox).not.toBeNull();
        expect(listBox!.y).toBeGreaterThan(formBox!.y);
    });
});