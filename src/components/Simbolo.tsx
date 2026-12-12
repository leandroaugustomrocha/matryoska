// Selo da Matryoska (chave antiga no círculo estrelado), recortado dos slides dela.
export default function Simbolo({ tamanho = 96, className = '' }: { tamanho?: number; className?: string }) {
  return (
    <img
      src="/images/selo.png"
      alt=""
      width={tamanho}
      height={tamanho}
      className={`simbolo ${className}`}
      decoding="async"
    />
  )
}
