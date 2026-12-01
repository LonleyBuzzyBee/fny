import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from 'firebase/firestore'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { getIdTokenResult, type User } from 'firebase/auth'
import { db, storage } from './firebase'
import { normalizeProduct } from './catalog'
import type { Product } from '../types'

export type ProductDraft = Omit<Product, 'id'>

export function subscribeProducts(
  onData: (products: Product[]) => void,
  onError: (message: string) => void,
) {
  if (!db) return () => undefined
  return onSnapshot(
    collection(db, 'items'),
    (snapshot) => {
      const products = snapshot.docs
        .map((item) => normalizeProduct(item.id, item.data()))
        .filter((item): item is Product => item !== null)
      onData(products)
    },
    (error) => onError(error.message),
  )
}

async function requireAdmin(user: User | null): Promise<void> {
  if (!user) throw new Error('Sign in with an admin account first.')
  const token = await getIdTokenResult(user, true)
  if (token.claims.admin !== true)
    throw new Error('This account does not have admin access.')
}

export async function uploadProductImage(
  file: File,
  user: User | null,
): Promise<string> {
  await requireAdmin(user)
  if (!storage) throw new Error('Firebase Storage is not configured.')
  if (!file.type.startsWith('image/')) throw new Error('Choose an image file.')
  if (file.size > 5_000_000) throw new Error('Choose an image under 5 MB.')
  const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '-')
  const imageRef = ref(storage, `products/${crypto.randomUUID()}-${safeName}`)
  await uploadBytes(imageRef, file, { contentType: file.type })
  return getDownloadURL(imageRef)
}

export async function saveProduct(
  draft: ProductDraft,
  user: User | null,
  id?: string,
): Promise<string> {
  await requireAdmin(user)
  if (!db) throw new Error('Firebase is not configured.')
  const data = {
    ...draft,
    price: Number(draft.price),
    rating: Number(draft.rating),
  }
  if (id) {
    await updateDoc(doc(db, 'items', id), data)
    return id
  }
  const created = await addDoc(collection(db, 'items'), data)
  return created.id
}

export async function removeProduct(
  id: string,
  user: User | null,
): Promise<void> {
  await requireAdmin(user)
  if (!db) throw new Error('Firebase is not configured.')
  await deleteDoc(doc(db, 'items', id))
}
