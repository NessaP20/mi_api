import { pool } from '../db.js';

const SERVER_ERROR = { message: 'Ocurrió un error en el servidor.' };


export const getAllUsers = async (req, res) => {
  try {
    const [result] = await pool.query('SELECT * FROM usuarios');
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({
        message:'Ocurrio un error en el servidor',
        error: err.message
    });
  }
};


export const getUserByName = async (req, res) => {
  try {
    const { nombre } = req.params;

    const [result] = await pool.query(
      'SELECT * FROM usuarios WHERE nombre LIKE ?',
      [`%${nombre}%`]
    );

    return result.length
      ? res.status(200).json(result)
      : res.status(404).json({ message: 'No encontrado' });

  } catch (err) {
    console.error(err);
    res.status(500).json({
        message:'Ocurrio un error en el servidor',
        error: err.message
    });
  }
};


export const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    const [result] = await pool.query(
      'SELECT * FROM usuarios WHERE email = ?',
      [email]
    );

    return result.length
      ? res.status(200).json(result)
      : res.status(404).json({ message: 'No encontrado' });

  } catch (err) {
    console.error(err);
    res.status(500).json({
        message:'Ocurrio un error en el servidor',
        error: err.message
    });
  }
};


export const createUser = async (req, res) => {
  try {
    const { nombre, documento, carnet, email, contrasenia, bloqueado, activo } = req.body;

    const [result] = await pool.query(
      `INSERT INTO usuarios 
      (nombre, documento, carnet, email, contrasenia, bloqueado, activo) 
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [nombre, documento, carnet, email, contrasenia, bloqueado, activo]
    );

    res.status(201).json({
      message: 'Usuario creado',
      id: result.insertId
    });

  }catch (err) {
    console.error(err);
    res.status(500).json({
        message:'Ocurrio un error en el servidor',
        error: err.message
    });
  }
};


export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, documento, carnet, email, contrasenia, bloqueado, activo } = req.body;

    const [result] = await pool.query(
      `UPDATE usuarios 
       SET nombre=?, documento=?, carnet=?, email=?, contrasenia=?, bloqueado=?, activo=?
       WHERE id_usuario=?`,
      [nombre, documento, carnet, email, contrasenia, bloqueado, activo, id]
    );

    return result.affectedRows > 0
      ? res.json({ message: 'Usuario actualizado' })
      : res.status(404).json({ message: 'Usuario no encontrado' });

  } catch (err) {
    console.error(err);
    res.status(500).json({
        message:'Ocurrio un error en el servidor',
        error: err.message
    });
  }
};


export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      'DELETE FROM usuarios WHERE id_usuario = ?',
      [id]
    );

    return result.affectedRows > 0
      ? res.json({ message: 'Usuario eliminado' })
      : res.status(404).json({ message: 'Usuario no encontrado' });

  } catch (err) {
    console.error(err);
    res.status(500).json({
        message:'Ocurrio un error en el servidor',
        error: err.message
    });
  }
};