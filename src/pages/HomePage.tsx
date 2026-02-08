import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  Paper,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';

const DELAY_OPTIONS = [0, 5, 10, 15, 20, 25, 30];

export const HomePage = () => {
  const [delaySeconds, setDelaySeconds] = useState<number>(0);
  const navigate = useNavigate();

  const handleDelayChange = (event: SelectChangeEvent<number>) => {
    setDelaySeconds(event.target.value as number);
  };

  const handleApiAccess = () => {
    navigate(`/users?delay=${delaySeconds}`);
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: '100%' }}>
          <Typography variant="h4" gutterBottom align="center">
            JSON Placeholder API Demo
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }} align="center">
            APIレスポンスの遅延時間を選択して、Suspenseのローディング動作を確認できます
          </Typography>

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel id="delay-select-label">指定秒数</InputLabel>
            <Select
              labelId="delay-select-label"
              id="delay-select"
              value={delaySeconds}
              label="指定秒数"
              onChange={handleDelayChange}
            >
              {DELAY_OPTIONS.map((seconds) => (
                <MenuItem key={seconds} value={seconds}>
                  {seconds}秒
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={handleApiAccess}
          >
            APIアクセス
          </Button>
        </Paper>
      </Box>
    </Container>
  );
};
