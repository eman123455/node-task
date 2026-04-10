import db from "../config/firebase.js";
export const getComments = async () => {
  const snapshot = await db.collection("comments").get();
  console.log(snapshot);
  
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};
export const getMyComments = async (userId) => {
  const snapshot = await db
    .collection("comments")
    .where("user", "==", userId)
    .get();
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const createComment = async (data, userId, postId) => {
  const doc = await db.collection("comments").add({
    content: data.content,
    user: userId,
    post: postId,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  });
  return doc.id;
};

export const updateComment = async (id, data, userId) => {
  const commentRef = db.collection("comments").doc(id);
  const commentDoc = await commentRef.get();
  if (!commentDoc.exists) throw new Error("Comment not found");
  if (commentDoc.data().user !== userId)
    throw new Error("Unauthorized: You can only update your own comments");
  await commentRef.update(data);
};

export const deleteComment = async (id, userId) => {
  const commentRef = db.collection("comments").doc(id);
  const commentDoc = await commentRef.get();
  if (!commentDoc.exists) throw new Error("Comment not found");
  if (commentDoc.data().user !== userId)
    throw new Error("Unauthorized: You can only delete your own comments");
  await commentRef.delete();
};
