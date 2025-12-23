import  dayjs  from 'dayjs'

export const formatTime = (time) => dayjs(time).format('YYYY年MM月DD日')