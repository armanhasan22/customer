// import React from 'react';
// import Progress from './Progress';
// import Resolved from './Resolved';

// const Banner = ({ inProgressCount, resolvedCount }) => (
//   <div className="p-5 flex gap-5 justify-center items-center flex-wrap">
//     <Progress count={inProgressCount} />
//     <Resolved count={resolvedCount} />
//   </div>
// );

// export default Banner;
import React from 'react';
import Progress from './Progress'
import Resolved from './Resolved';

const Banner = ({ inProgressCount, resolvedCount }) => (
  <div className="p-5 flex gap-5 justify-center items-center flex-wrap">
    <Progress count={inProgressCount} />
    <Resolved count={resolvedCount} />
  </div>
);

export default Banner;