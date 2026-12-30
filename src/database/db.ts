import * as SQLite from 'expo-sqlite';
import { Group, Member } from '../types/models';

const db = SQLite.openDatabaseSync('attendy.db');

export const setupDatabase = () => {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS groupes (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT,
        location TEXT
      );
    `);

    db.execSync(`
      CREATE TABLE IF NOT EXISTS members (
        id TEXT PRIMARY KEY NOT NULL,
        groupId TEXT,
        name TEXT,
        FOREIGN KEY (groupId) REFERENCES groupes(id)
      );
    `);

    console.log('Database setup complete');
  } catch (error) {
    console.error('Error setting up database: ', error);
  }
};

export const addGroup = (id: string, name: string, location: string) => {
  try {
    db.runSync(
      'INSERT INTO groupes (id, name, location) VALUES (?, ?, ?)',
      [id, name, location]
    );
    console.log('Group added successfully');
  } catch (error) {
    console.error('Error adding group: ', error);
  }
};

export const getGroups = (): Group[] => {
  try {
    const resultSet = db.getAllSync('SELECT * FROM groupes');
    return resultSet as Group[];
  } catch (error) {
    console.error('Error fetching groupes: ', error);
    return [];
  }
};

export const updateGroup = (id: string, name: string, location: string) => {
  try {
    db.runSync(
      'UPDATE groupes SET name = ?, location = ? WHERE id = ?',
      [name, location, id]
    );
    console.log('Group updated successfully');
  } catch (error) {
    console.error('Error updating group: ', error);
  }
};

export const deleteGroup = (id: string) => {
  try {
    db.withTransactionSync(() => {
      db.runSync('DELETE FROM members WHERE groupId = ?', [id]);
      db.runSync('DELETE FROM groupes WHERE id = ?', [id]);
    });
    console.log('Group deleted successfully');
  } catch (error) {
    console.error('Error deleting group: ', error);
  }
};

export const addMember = (id: string, groupId: string, name: string) => {
  try {
    db.runSync(
      'INSERT INTO members (id, groupId, name) VALUES (?, ?, ?)',
      [id, groupId, name]
    );
    console.log('Member added successfully');
  } catch (error) {
    console.error('Error adding member: ', error);
  }
};

export const getMembers = (groupId?: string): Member[] => {
  try {
    const query = groupId 
      ? 'SELECT * FROM members WHERE groupId = ?' 
      : 'SELECT * FROM members';
    const resultSet = groupId 
      ? db.getAllSync(query, [groupId]) 
      : db.getAllSync(query);
    return resultSet as Member[];
  } catch (error) {
    console.error('Error fetching members: ', error);
    return [];
  }
};
