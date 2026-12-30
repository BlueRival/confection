// A column of the grid: the key of its value in each row, its name, and a short form of the name.
export interface HeatLine {
  key: string;
  label: string;
  short?: string;
}

export interface HeatLayout {
  labelW: number;
  colW: number;
}
