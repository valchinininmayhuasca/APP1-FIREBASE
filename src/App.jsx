import { useState, useEffect} from 'react'
import { db } from './lib/firebase'
import { collection, onSnapshot } from 'firebase/firestore'  
  import './App.css'

function App() {
  const [posts, setPosts] = useState([])


    //Referencia a la coleccion de Firestore  
    useEffect(() => {
  const colRef = collection(db, 'post');
  //Conseguir los datos con la actualización automática 
  const unsubscribe = onSnapshot(colRef, (snapshot) => {
    const docs = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }))
    setPosts(docs)
  })
  return() => unsubscribe ()
}, [])

  return (
    <>
      <div>Post</div>
      <ul>
        {posts.map(post => (
          <li key={post.id}>{post.mensaje}</li>
        ))}
      </ul>
    </>
  )
}

export default App
