import { fetchDetailMovie } from "./slice";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function DetailMovie() {
  const state = useSelector((state) => state.detailMovieReducer);
  console.log(state);
  const dispatch = useDispatch();
  const params = useParams();

  const { id } = params;
  useEffect(() => {
    dispatch(fetchDetailMovie(id));
  }, []);
  if (state.loading) return <p>...Loading</p>;
  const renderInfoMovie = () => {
    const { data } = state;
    if (data) {
      return (
        <div>
          <h1>Ten phim: {data.tenPhim}</h1>
          <img
            className="rounded-t-base"
            src={data.hinhAnh}
            alt={data.tenPhim}
          />
          <p>Mo ta: {data.moTa}</p>
        </div>
      );
    }
  };

  return (
    <div>
      <h1>DetailMovie</h1>
      {renderInfoMovie()}
    </div>
  );
}
