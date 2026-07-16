import { Link } from "react-router-dom";

export default function Movie(props) {
  const { movie } = props;
  return (
    <div className="bg-neutral-primary-soft block max-w-sm border border-default rounded-base shadow-xs">
      <img className="rounded-t-base" src={movie.hinhAnh} alt={movie.tenPhim} />
      <div className="p-6 text-center">
        <Link to={`/detail-movie/${movie.maPhim}`}>
          <h5 className="mt-3 mb-6 text-2xl font-semibold tracking-tight text-heading">
            {movie.tenPhim}
          </h5>
        </Link>
        {/* <Link className="" to={`/detail-movie/${movie.maPhim}`}>
          Detail
        </Link> */}
      </div>
    </div>
  );
}
