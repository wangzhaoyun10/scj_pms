/**
 * 项目空间表迁移脚本
 */

const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// 读取.env文件
const envPath = path.join(__dirname, '../.env');
const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) {
    env[key.trim()] = value.trim();
  }
});

const pool = new Pool({
  host: env.DB_HOST || 'localhost',
  port: parseInt(env.DB_PORT || '5432'),
  user: env.DB_USERNAME || 'postgres',
  password: env.DB_PASSWORD || '888888',
  database: env.DB_DATABASE || 'scj_pms',
});

async function migrate() {
  const client = await pool.connect();
  try {
    console.log('开始执行项目空间表迁移...');

    // 读取SQL文件
    const sqlPath = require('path').join(__dirname, '../database/migrations/project_space_tables.sql');
    const sql = require('fs').readFileSync(sqlPath, 'utf8');

    // 执行SQL
    await client.query(sql);
    console.log('✅ 表结构创建成功');

    // 读取预设数据SQL
    const seedPath = require('path').join(__dirname, '../database/seed_project_space.sql');
    const seedSql = require('fs').readFileSync(seedPath, 'utf8');

    // 执行预设数据SQL
    await client.query(seedSql);
    console.log('✅ 预设数据导入成功');

  } catch (error) {
    console.error('❌ 迁移失败:', error.message);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

migrate()
  .then(() => {
    console.log('迁移完成');
    process.exit(0);
  })
  .catch((error) => {
    console.error('迁移失败:', error);
    process.exit(1);
  });
