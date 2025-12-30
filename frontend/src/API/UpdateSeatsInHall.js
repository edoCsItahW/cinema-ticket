async function updateOccupiedSeatsInHall(BASE_URL, hallUpdate) {
  const url = `${BASE_URL}/movie/${hallUpdate.movieId}/${hallUpdate.movieSession}`;
  try {
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(hallUpdate),
    });

    if (!response.ok) {
      throw new Error('更新影厅座位信息失败');
    }

    return true;
  } catch (error) {
    console.error('更新座位信息出错:', error);
    return false;
  }
}

export default updateOccupiedSeatsInHall;
