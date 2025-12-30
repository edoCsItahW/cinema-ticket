function SeatShowcase() {
  return (
    <div>
      <ul className='ShowCase'>
        <li>
          <span className='seat' /> <small>可用</small>
        </li>
        <li>
          <span className='seat recommended' /> <small>推荐</small>
        </li>
        <li>
          <span className='seat selected' /> <small>已选</small>
        </li>
        <li>
          <span className='seat occupied' /> <small>已占用</small>
        </li>
      </ul>
    </div>
  );
}

export default SeatShowcase;
