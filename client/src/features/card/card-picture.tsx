import type { Picture } from "shared";

export function CardPicture({ picture, name }: { picture: Picture; name: string }) {
  if (!picture.url) {
    return (
      <div className="grid h-full place-items-center bg-[#24232a] text-[13px] font-medium text-white/70">
        Your friend goes here
      </div>
    );
  }

  // Zooming leaves spare picture outside the frame. x and y slide through that spare part only,
  // so an empty edge can never show.
  const spare = (picture.zoom - 1) / 2;

  return (
    <img
      src={picture.url}
      alt={name}
      draggable={false}
      className="h-full w-full object-cover"
      style={{
        objectPosition: `${50 - picture.x / 2}% ${50 - picture.y / 2}%`,
        transform: `translate(${picture.x * spare}%, ${picture.y * spare}%) scale(${picture.zoom})`,
      }}
    />
  );
}
