import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { addPhoneCalendar } from '@tarojs/taro-h5';

const dates = ['2027-01-15T09:00:00Z', '2028-02-29T12:34:00Z', '2026-12-31T23:59:00Z', '2027-01-01T00:01:00Z'];

function App() {
  const [status, setStatus] = useState('');
  const [date, setDate] = useState(dates[0]);
  const milliseconds = Date.parse(date);
  async function download(title, startTime) {
    const result = await addPhoneCalendar({ title, startTime, alarm: false });
    setStatus(result.errMsg);
  }
  return <section>
    <h1>导出日程</h1>
    <label>日程开始时间（UTC）
      <select value={date} onChange={event => { setDate(event.target.value); setStatus(''); }}>
        {dates.map(value => <option key={value}>{value}</option>)}
      </select>
    </label>
    <button onClick={() => download('seconds', milliseconds / 1000)}>按文档传秒</button>
    <button onClick={() => download('milliseconds', milliseconds)}>毫秒对照</button>
    <p role="status">{status}</p>
    <p>用文本编辑器打开下载的 .ics，查看 DTSTART 一行。</p>
  </section>;
}
createRoot(document.getElementById('root')).render(<App />);
