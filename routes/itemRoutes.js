import express from "express";
import { db } from "../firebaseService.js";
import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";

const router = express.Router();

// GET all items
router.get("/", async (req, res) => {
  try {
    const snapshot = await getDocs(collection(db, "items"));
    const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new item
router.post("/", async (req, res) => {
  try {
    const docRef = await addDoc(collection(db, "items"), req.body);
    res.json({ id: docRef.id, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE item
router.put("/:id", async (req, res) => {
  try {
    const docRef = doc(db, "items", req.params.id);
    await updateDoc(docRef, req.body);
    res.json({ message: "Item updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE item
router.delete("/:id", async (req, res) => {
  try {
    await deleteDoc(doc(db, "items", req.params.id));
    res.json({ message: "Item deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
