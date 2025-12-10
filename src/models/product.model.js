// models/product.model.js
import { db } from '../config/firebase.js';
import { collection, getDocs, getDoc, addDoc, deleteDoc, doc, updateDoc } from "firebase/firestore";

const COLLECTION_NAME = 'products';

// Método para obtener todos los documentos
export const getAll = async () => {
  const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

// Método para obtener por ID
export const getOne = async (id) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
};

// Método para crear
export const create = async (data) => {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), data);
  return { id: docRef.id, ...data };
};

// Método para eliminar
export const remove = async (id) => {
  await deleteDoc(doc(db, COLLECTION_NAME, id));
  return true;
};

// Método para actualizar (opcional según requerimiento)
export const update = async (id, data) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(docRef, data);
  return { id, ...data };
};