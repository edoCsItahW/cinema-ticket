async function GetSeatPlan(movieId, movieSession = {}) {
  try {
    const response = await fetch(
      `http://localhost:8080/api/v1/movie/${movieId}/${movieSession.time}`,
      {
        method: 'GET',
        headers: {
          accept: 'application/json',
        },
      },
    );

    if (response.status === 404) {
      console.log('未找到预保存的座位图');
      return null;
    }

    const data = await response.json();
    console.log('座位图:', data);
    return data;
  } catch (error) {
    console.error('获取座位图时出错:',error);
    return null;
  }
}

export default GetSeatPlan;
