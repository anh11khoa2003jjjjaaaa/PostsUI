import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const api = {
  // POSTS
  getPosts: () => axios.get(`${BASE_URL}/posts`),
  createPost: (data) => axios.post(`${BASE_URL}/posts`, data),
  updatePost: (id, data) => axios.put(`${BASE_URL}/posts/${id}`, data),
  deletePost: (id) => axios.delete(`${BASE_URL}/posts/${id}`),

  // COMMENTS
  getComments: () => axios.get(`${BASE_URL}/comments`),
  createComment: (data) => axios.post(`${BASE_URL}/comments`, data),
  updateComment: (id, data) => axios.put(`${BASE_URL}/comments/${id}`, data),
  deleteComment: (id) => axios.delete(`${BASE_URL}/comments/${id}`),

  // ALBUMS
  getAlbums: () => axios.get(`${BASE_URL}/albums`),
  createAlbum: (data) => axios.post(`${BASE_URL}/albums`, data),
  updateAlbum: (id, data) => axios.put(`${BASE_URL}/albums/${id}`, data),
  deleteAlbum: (id) => axios.delete(`${BASE_URL}/albums/${id}`),

  // PHOTOS
  getPhotos: () => axios.get(`${BASE_URL}/photos`),
  createPhoto: (data) => axios.post(`${BASE_URL}/photos`, data),
  updatePhoto: (id, data) => axios.put(`${BASE_URL}/photos/${id}`, data),
  deletePhoto: (id) => axios.delete(`${BASE_URL}/photos/${id}`),

  // TODOS
  getTodos: () => axios.get(`${BASE_URL}/todos`),
  createTodo: (data) => axios.post(`${BASE_URL}/todos`, data),
  updateTodo: (id, data) => axios.put(`${BASE_URL}/todos/${id}`, data),
  deleteTodo: (id) => axios.delete(`${BASE_URL}/todos/${id}`),

  // USERS
  getUsers: () => axios.get(`${BASE_URL}/users`),
  createUser: (data) => axios.post(`${BASE_URL}/users`, data),
  updateUser: (id, data) => axios.put(`${BASE_URL}/users/${id}`, data),
  deleteUser: (id) => axios.delete(`${BASE_URL}/users/${id}`),
};
