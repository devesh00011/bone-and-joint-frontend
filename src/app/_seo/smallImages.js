// Admin panel photos are 1–2 MB each. The image host can send a smaller copy,
// so every photo address is changed to ask for one no wider than 1200 px.
const FULL_SIZE = /(https:\/\/res\.cloudinary\.com\/[^/"]+\/image\/upload\/)(v\d+\/)/g

export const smallImages = (data) =>
  data ? JSON.parse(JSON.stringify(data).replace(FULL_SIZE, '$1c_limit,w_1200,q_auto,f_webp/$2')) : data
