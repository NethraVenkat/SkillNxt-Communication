import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests/browser',timeout:240000,workers:1,reporter:'list',use:{baseURL:'http://127.0.0.1:5180',headless:true,channel:'msedge',screenshot:'only-on-failure',trace:'off'},outputDir:'test-results'});
