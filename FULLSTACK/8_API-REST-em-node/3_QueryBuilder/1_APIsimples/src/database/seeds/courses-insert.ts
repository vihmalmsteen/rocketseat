import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("courses").del();

    // Inserts seed entries
    await knex("courses").insert([
        {name: 'TypeScript', description: 'JS with types'},
        {name: 'JavaScript', description: 'web language'},
        {name: 'HTML', description: 'web skeleton'},
        {name: 'CSS', description: 'web style'},
        {name: 'Java', description: 'backend'},
        {name: 'Python', description: 'data analysis'},    
        {name: 'SQL', description: 'database'},
    ]);
};