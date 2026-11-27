export const contact = {
  primary: { number: '51995130448', label: '+51 995 130 448' },
  secondary: { number: '51936251274', label: '+51 936 251 274' },
  location: 'Chiclayo, Lambayeque, Perú',
  landmark: 'Centro Comercial Cubas Plaza',
}

export const messages = {
  general: 'He visitado su página web y me gustaría consultar por sus servicios.',
  diagnosis: 'Me gustaría solicitar un diagnóstico técnico para mi celular.',
  screen: 'Me gustaría consultar por un cambio de pantalla para mi celular.',
  battery: 'Me gustaría consultar por un cambio de batería para mi celular.',
  charging: 'Me gustaría consultar por la reparación del puerto de carga de mi celular.',
  hardware: 'Me gustaría consultar por una falla en los componentes internos de mi celular.',
  software: 'Me gustaría consultar por soporte de software para mi celular.',
  repair: 'Me gustaría consultar por la reparación de mi celular.',
  phones: 'Me gustaría consultar qué equipos móviles tienen disponibles.',
  iphone: 'Me gustaría consultar qué modelos de iPhone tienen disponibles.',
  android: 'Me gustaría consultar qué smartphones Android tienen disponibles.',
  accessories: 'Me gustaría consultar qué accesorios para celulares tienen disponibles.',
}

export function whatsappLink(topic = 'general', number = contact.primary.number) {
  return `https://wa.me/${number}?text=${encodeURIComponent(`Hola, Percy & Enrique. ${messages[topic]}`)}`
}
