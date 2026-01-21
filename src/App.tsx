import { useEffect, useState } from 'react';
import Filters from './components/Filters';
import CandidatesTable from './components/CandidatesTable';
import type { Candidate, FiltersType } from './types/Candidate';
import { Container, Typography, Button, Box } from '@mui/material';
import FilterListOffIcon from '@mui/icons-material/FilterListOff';

const App: React.FC = () => {
  const resetValues: FiltersType = { name: '', position: "", status: "", yearsOfExperience: undefined }
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [filters, setFilters] = useState<FiltersType>(resetValues);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCandidates = async () => { // I decided not to use Tanstack query due that I have json server and the data is static for this assignment
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('http://localhost:3001/candidates'); // host should be declared in env file
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        setCandidates(data);
      } catch (error) {
        console.error('Failed to fetch candidates:', error);
        setError('Failed to load candidates');

      }
      finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, []); // no dependency --> only run once when initialize component

  const handleFilterChange = (key: keyof FiltersType, value: FiltersType[keyof FiltersType]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredCandidates = candidates.filter((c) => {
    const matchesName =
      filters.name === '' ||
      c.name.toLowerCase().includes(filters.name.toLowerCase()); // john = JOHN = John  
    const matchesPosition =
      filters.position === '' || c.position === filters.position;
    const matchesStatus =
      filters.status === '' || c.status === filters.status;
    const matchesExperience =
      !filters.yearsOfExperience ||
      c.yearsOfExperience && c.yearsOfExperience >= filters.yearsOfExperience; // yearsOfExperience!=undefined && ... 

    return matchesName && matchesPosition && matchesStatus && matchesExperience;
  });

  const resetFilters = () => {
    setFilters(resetValues);
  };

  return (
    <Container maxWidth="md">
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        sx={{ paddingTop: 4 }}
      >
        <Typography variant="h4" gutterBottom align="center">
          Candidates Filtering App
        </Typography>
        {loading && <Typography>Loading...</Typography>}
        {error && <Typography color="error">{error}</Typography>}
        {!loading &&
          <div>
            <Box width="100%" mb={2}>
              <Filters
                name={filters.name}
                position={filters.position}
                status={filters.status}
                yearsOfExperience={filters.yearsOfExperience}
                onFilterChange={handleFilterChange}
              />
            </Box>

            <Button
              variant="contained"
              onClick={resetFilters}
              sx={{ marginBottom: 3 }}
              endIcon={<FilterListOffIcon />}
            >
              Reset Filters
            </Button>

            <Box width="100%">
              <CandidatesTable candidates={filteredCandidates} />
            </Box>
          </div>}
      </Box>
    </Container>
  );
}

export default App;
