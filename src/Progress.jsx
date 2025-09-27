import React from 'react';
import vector1 from './assets/vector1.png';

const Progress = ({ count }) => (
  <div className="rounded-xl w-full max-w-[720px] h-[250px] flex items-center justify-between bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
    <div className="h-full w-full">
      <img src={vector1} alt="" className="h-full w-full" />
    </div>
    <div className="flex-col justify-center items-center text-center">
      <h3 className="text-[19px] text-white">InProgress</h3>
      <p className="font-semibold text-7xl text-white">{count}</p>
    </div>
    <div className="h-full w-full">
      <img src={vector1} alt="" className="h-full w-full scale-x-[-1]" />
    </div>
  </div>
);

export default Progress;