import Image from 'next/image';

interface CardProps {
  image: string;
  name?: string;
}

export default function Card({ image, name }: CardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white">
      <div className="aspect-[4/3] relative">
        <Image
          src={image}
          alt={name || 'Card image'}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized
        />
      </div>
      {name && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <h3 className="text-white font-semibold text-sm">{name}</h3>
        </div>
      )}
    </div>
  );
}

