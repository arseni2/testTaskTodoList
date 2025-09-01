import { test, expect } from '@playwright/test';
import { TodoPagePOM } from '../pom/todoPagePOM';

test.describe('Фильтрация задач', () => {
    let todoPagePOM: TodoPagePOM;

    test.beforeEach(async ({ page }) => {
        todoPagePOM = new TodoPagePOM(page);
        await page.goto('/');
    });

    test('есть активные и выполненные задачи, выбрать фильтр "Active", отображаются только активные', async () => {
        await todoPagePOM.addTask('Активная задача');
        await todoPagePOM.addTask('Завершённая задача');

        // Завершим одну
        const completedId = await todoPagePOM.getTaskIdByTitle('Завершённая задача');
        await todoPagePOM.toggleTaskStatusById(completedId);

        // Переключим на Active
        await todoPagePOM.setFilterActive();

        // Только активная видна
        const activeId = await todoPagePOM.getTaskIdByTitle('Активная задача');
        await expect(todoPagePOM.getTaskTitle(activeId)).toBeVisible();

        // Завершённая — не видна
        await expect(todoPagePOM.getTaskTitle(completedId)).not.toBeVisible();
    });

    test('есть активные и выполненные задачи, выбрать фильтр "Completed", отображаются только выполненные', async () => {
        await todoPagePOM.addTask('Активная задача');
        await todoPagePOM.addTask('Завершённая задача');

        const completedId = await todoPagePOM.getTaskIdByTitle('Завершённая задача');
        await todoPagePOM.toggleTaskStatusById(completedId);

        await todoPagePOM.setFilterCompleted();

        // Только завершённая видна
        await expect(todoPagePOM.getTaskTitle(completedId)).toBeVisible();

        // Активная — не видна
        const activeId = await todoPagePOM.getTaskIdByTitle('Активная задача');
        await expect(todoPagePOM.getTaskTitle(activeId)).not.toBeVisible();
    });

    test('есть задачи, выбрать фильтр "All", отображаются все задачи', async () => {
        await todoPagePOM.addTask('Активная');
        await todoPagePOM.addTask('Завершённая');

        const completedId = await todoPagePOM.getTaskIdByTitle('Завершённая');
        await todoPagePOM.toggleTaskStatusById(completedId);

        // Сначала посмотрим только активные
        await todoPagePOM.setFilterActive();
        await expect(todoPagePOM.getTaskTitle(completedId)).not.toBeVisible();

        // Теперь "All" — должны появиться обе
        await todoPagePOM.setFilterAll();

        const activeId = await todoPagePOM.getTaskIdByTitle('Активная');
        await expect(todoPagePOM.getTaskTitle(activeId)).toBeVisible();
        await expect(todoPagePOM.getTaskTitle(completedId)).toBeVisible();
    });

    test('нет задач, выбрать любой фильтр, отображается сообщение "Нет задач"', async () => {
        await todoPagePOM.setFilterActive();
        await expect(todoPagePOM.emptyMessage).toBeVisible();
        await expect(todoPagePOM.emptyMessage).toHaveText('Нет задач');

        await todoPagePOM.setFilterCompleted();
        await expect(todoPagePOM.emptyMessage).toBeVisible();

        await todoPagePOM.setFilterAll();
        await expect(todoPagePOM.emptyMessage).toBeVisible();
    });

    test('переключение между фильтрами, активный фильтр выделяется цветом', async () => {
        await todoPagePOM.addTask('Просто задача');

        // Проверим, что при клике на фильтр он становится активным (цветной)
        await todoPagePOM.setFilterActive();
        await expect(todoPagePOM.filterActive).toHaveClass(/primary/); // MUI использует классы .MuiButton-colorPrimary

        await todoPagePOM.setFilterCompleted();
        await expect(todoPagePOM.filterCompleted).toHaveClass(/primary/);
        await expect(todoPagePOM.filterActive).not.toHaveClass(/primary/);

        await todoPagePOM.setFilterAll();
        await expect(todoPagePOM.filterAll).toHaveClass(/primary/);
        await expect(todoPagePOM.filterCompleted).not.toHaveClass(/primary/);
    });
});