import { Page, expect } from '@playwright/test';

export class TodoPagePOM {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    getTaskItem(id: string) {
        return this.page.getByTestId(`task-item-${id}`);
    }

    getTaskCheckbox(id: string) {
        return this.page.getByTestId(`task-checkbox-${id}`).locator('input[type="checkbox"]');
    }

    getDeleteButton(id: string) {
        return this.page.getByTestId(`delete-task-btn-${id}`);
    }

    getTaskTitle(id: string) {
        return this.page.getByTestId(`task-title-${id}`);
    }

    get filterAll() {
        return this.page.getByTestId('filter-all');
    }

    get filterActive() {
        return this.page.getByTestId('filter-active');
    }

    get filterCompleted() {
        return this.page.getByTestId('filter-completed');
    }

    async setFilterAll() {
        await this.filterAll.click();
    }

    async setFilterActive() {
        await this.filterActive.click();
    }

    async setFilterCompleted() {
        await this.filterCompleted.click();
    }

    get clearCompletedButton() {
        return this.page.getByTestId('clear-completed-btn');
    }

    async clearCompletedTasks() {
        await this.clearCompletedButton.click();
    }

    get taskInput() {
        //TextField - это не инпут, а обертка над ним
        return this.page.getByTestId('task-input').locator('input[type="text"]');
    }

    get addButton() {
        return this.page.getByTestId('add-task-btn');
    }

    get taskList() {
        return this.page.getByTestId('task-list');
    }

    get emptyMessage() {
        return this.page.getByTestId('empty-list-message');
    }

    // === Действия ===
    async addTask(title: string) {
        await this.taskInput.fill(title);
        //await this.addButton.click();
        await this.taskInput.press('Enter');
    }

    // === Проверки ===
    async hasTask(title: string): Promise<boolean> {
        return await this.page.getByText(title).isVisible();
    }

    async getTaskElement(title: string) {
        return this.page.getByText(title);
    }

    async isInputEmpty(): Promise<boolean> {
        return (await this.taskInput.inputValue()) === '';
    }

    async getTaskIdByTitle(title: string): Promise<string> {
        const taskItem = this.page
            .locator('[data-testid^="task-item-"]')
            .filter({ has: this.page.getByText(title) })
            .first();

        await expect(taskItem).toBeVisible({ timeout: 5000 });

        const fullTestId = await taskItem.getAttribute('data-testid');
        const id = fullTestId?.split('task-item-')[1];

        if (!id) {
            throw new Error(`Не удалось найти ID задачи по названию: ${title}`);
        }

        return id;
    }

    async getAllTaskIds(): Promise<string[]> {
        const testIds = await this.page
            .locator('[data-testid^="task-item-"]')
            .evaluateAll((els) => els.map(el => el.getAttribute('data-testid')));
        return testIds.map(tid => tid?.split('task-item-')[1]).filter(Boolean) as string[];
    }

    async assertTaskRendered(taskId: string): Promise<void> {
        await expect(this.getTaskTitle(taskId)).toBeVisible();
        await expect(this.getTaskCheckbox(taskId)).toBeVisible();
        await expect(this.getDeleteButton(taskId)).toBeVisible();
    }

    async toggleTaskStatusById(taskId: string): Promise<void> {
        await this.getTaskCheckbox(taskId).click();
    }

    async toggleTaskStatusByTitle(title: string): Promise<string> {
        const taskId = await this.getTaskIdByTitle(title);
        await this.getTaskCheckbox(taskId).click();
        return taskId; // возвращаем ID, чтобы проверить стили
    }

    async deleteTaskById(taskId: string): Promise<void> {
        await this.getDeleteButton(taskId).click();
    }

    async deleteTaskByTitle(title: string): Promise<void> {
        const taskId = await this.getTaskIdByTitle(title);
        await this.getDeleteButton(taskId).click();
    }
}