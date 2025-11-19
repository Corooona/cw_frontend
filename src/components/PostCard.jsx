export const PostCard = ({ post }) => {
  return (
    <div className="shadow-md rounded-lg p-4 bg-white mb-3">
      <h2 className="text-xl font-bold">{post.nombre}</h2>
      <p className="text-sm text-gray-600">Fecha: {post.fecha}</p>
      <p className="mt-2">{post.descripcion}</p>

      {post.caso && (
        <p className="text-blue-700 font-semibold mt-2">
          Caso: {post.caso}
        </p>
      )}

      {post.enlace && (
        <a
          href={post.enlace}
          className="block mt-3 underline text-blue-500"
          target="_blank"
        >
          Ver enlace
        </a>
      )}
    </div>
  );
};
