import React from 'react';
import type { CandidateStatus, FiltersType } from '../types/Candidate';
import { TextField, MenuItem, Box } from '@mui/material';

interface FiltersProps {
  name: string;
  position: string;
  status: string;
  yearsOfExperience: number | '';
  onFilterChange: <K extends keyof FiltersType>(key: K, value: FiltersType[K]) => void;
}

const positions = ['Frontend', 'Backend', 'Fullstack'];
const statuses: CandidateStatus[] = ['New', 'Interview', 'Hired'];

const Filters: React.FC<FiltersProps> = ({
  name,
  position,
  status,
  yearsOfExperience,
  onFilterChange
}) => {
  return (
    <Box display="flex" flexWrap="wrap" gap={2} mb={2}
    >
      <Box flex="1 1 200px">
        <TextField
          label="Name"
          fullWidth
          value={name}
          onChange={(e) => onFilterChange('name', e.target.value)}
        />
      </Box>

      <Box flex="1 1 200px">
        <TextField
          select
          label="Position"
          fullWidth
          value={position}
          onChange={(e) => onFilterChange('position', e.target.value)}
          disabled={name.trim() === ''}
        >
          <MenuItem value="">Select Position</MenuItem>
          {positions.map((pos) => (
            <MenuItem key={pos} value={pos}>{pos}</MenuItem>
          ))}
        </TextField>
      </Box>

      <Box flex="1 1 200px">
        <TextField
          select
          label="Status"
          fullWidth
          value={status}
          onChange={(e) => onFilterChange('status', e.target.value)}
          disabled={position === ''}
        >
          <MenuItem value="">Select Status</MenuItem>
          {statuses.map((st) => (
            <MenuItem key={st} value={st}>{st}</MenuItem>
          ))}
        </TextField>
      </Box>

      <Box flex="1 1 200px">
        <TextField
          type="number"
          label="Years of Experience"
          fullWidth
          slotProps={{ htmlInput: { min: 0 } }}
          value={yearsOfExperience}
          onChange={(e) => {
            const value = e.target.value;
            if (value === '') {
              onFilterChange('yearsOfExperience', '');
            } else {
              const num = Math.max(0, Number(value)); // validate that the minimum number is 0 or choosen num
              onFilterChange('yearsOfExperience', num);
            }
          }}
        />
      </Box>
    </Box>
  );
};

export default Filters;
