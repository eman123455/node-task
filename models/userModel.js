import db from '../config/firebase.js'
export const getUsers= async () => {
    const snapshot = await db.collection("users").get()
    return  snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }))
}
export const createUser = async (data) => {
     const doc  = await db.collection("users").add({
        name: data.name,
        age: data.age,
        password: data.password,
        email: data.email, 
        isConfirmed: false,
        role: "user",
        createdAt: Date.now(),
        updatedAt: Date.now()
     })
     return doc.id
}

export const updateUser = async(userId, data) => {
     await db.collection("users").doc(userId).update(data)
}

export const deleteUser = async(userId) => {
     await db.collection("users").doc(userId).delete()
}

