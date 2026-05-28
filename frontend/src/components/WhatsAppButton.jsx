import { MessageCircle } from 'lucide-react'

function WhatsAppButton() {
  const phone = '5511999999999' // ⚠️ coloque o número real com DDD
  const message = 'Olá! Vim pelo site da Vértice Company e gostaria de entender melhor como vocês podem ajudar meu negócio.'

  const link = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button"
    >
      <MessageCircle size={28} />
    </a>
  )
}

export default WhatsAppButton