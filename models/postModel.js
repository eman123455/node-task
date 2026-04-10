import db from "../config/firebase.js";

export const getPosts = async () => {
  const snapshot = await db.collection("posts").get();
  console.log(snapshot);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};
export const getMyPosts = async (userId) => {
  const snapshot = await db
    .collection("posts")
    .where("user", "==", userId)
    .get();
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const createPost = async (data, userId) => {
  const doc = await db.collection("posts").add({
    title: data.title,
    content: data.content,
    user: userId, // userId reference
    createdAt: Date.now(),
    updatedAt: Date.now(),
  });
  return doc.id;
};

export const updatePost = async (id, data, userId) => {
  const postRef = db.collection("posts").doc(id);
  const postDoc = await postRef.get();
  if (!postDoc.exists) throw new Error("Post not found");
  if (postDoc.data().user !== userId)
    throw new Error("Unauthorized: You can only update your own posts");
  await postRef.update(data);
};

export const deletePost = async (id, userId) => {
  const postRef = db.collection("posts").doc(id);
  const postDoc = await postRef.get();
  if (!postDoc.exists) throw new Error("Post not found");
  if (postDoc.data().user !== userId)
    throw new Error("Unauthorized: You can only delete your own posts");
  await postRef.delete();
};
