import clsx from 'clsx';

import styles from './dashboard.module.css';
const number = 10;

export default function Dashboard() {
  return (
    <div>
      <h2
        className={clsx(`text-blue-500 ${styles['dashboard-text']}`, {
          'bg-amber-200': number === 10,
        })}
      >
        Dashboard page
      </h2>
    </div>
  );
}
