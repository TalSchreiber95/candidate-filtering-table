import React, { useState } from 'react';
import type { Candidate } from '../types/Candidate';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Box,
  Typography
} from '@mui/material';

interface TableProps {
  candidates: Candidate[];
}

const CandidatesTable: React.FC<TableProps> = ({ candidates }) => {
  const [page, setPage] = useState<number>(0);
  const rowsPerPage = 10;

  const handleChangePage: (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => void = (_, newPage) => {
    setPage(newPage);
  };

  const paginatedCandidates = candidates.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Paper>
      <Box px={2} pt={2}>
        <Typography variant="body2">
          Total candidates: {candidates.length}
        </Typography>
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Position</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Years of Experience</strong></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedCandidates.map((c) => (
              <TableRow key={c.id}>
                <TableCell>{c.name}</TableCell>
                <TableCell>{c.email}</TableCell>
                <TableCell>{c.position}</TableCell>
                <TableCell>{c.status}</TableCell>
                <TableCell>{c.yearsOfExperience}</TableCell>
              </TableRow>
            ))}

            {paginatedCandidates.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No candidates found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={candidates.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[10]}
      />
    </Paper>
  );
};

export default CandidatesTable;
