import { test, expect } from '@playwright/test';
import { TodoPagePOM } from '../pom/todoPagePOM';

test.describe('Добавление задачи', () => {
    let todoPagePOM: TodoPagePOM;

    test.beforeEach(async ({ page }) => {
        todoPagePOM = new TodoPagePOM(page);
        await page.goto('/');
    });

    test('поле ввода пустое, ввести валидное название задачи, задача появляется в списке и поле очищается', async () => {
        await todoPagePOM.addTask('Выучить Playwright');
        await expect(todoPagePOM.page.getByText('Выучить Playwright')).toBeVisible();
        await expect(todoPagePOM.taskInput).toBeEmpty();
    });

    test('поле ввода пустое, ввести строку из пробелов, задача не добавляется и отображается сообщение "Нет задач"', async () => {
        await todoPagePOM.taskInput.fill('   ');
        await todoPagePOM.addButton.click();
        await expect(todoPagePOM.emptyMessage).toBeVisible();
        await expect(todoPagePOM.taskList).toContainText('Нет задач');
    });

    test('поле ввода пустое, ввести строку только из пробелов, задача не добавляется и список остаётся пустым', async () => {
        await todoPagePOM.taskInput.fill('     ');
        await todoPagePOM.addButton.click();
        const taskCount = await todoPagePOM.page.locator('[data-testid^="task-item-"]').count();
        expect(taskCount).toBe(0);
    });

    test('задача была добавлена, отправить форму с новой задачей, поле ввода очищается после добавления', async () => {
        await todoPagePOM.addTask('Задача для проверки очистки');
        await expect(todoPagePOM.taskInput).toBeEmpty();
    });
});