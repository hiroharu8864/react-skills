import { Suspense } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Box, Button, Container } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { UserList } from '../components/organisms/UserList';
import { LoadingFallback } from '../components/atoms/LoadingFallback';

export const UsersPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const delaySeconds = Number(searchParams.get('delay')) || 0;

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 2 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
          sx={{ mb: 2 }}
        >
          戻る
        </Button>
        <Suspense fallback={<LoadingFallback />}>
          <UserList delaySeconds={delaySeconds} />
        </Suspense>
      </Box>
    </Container>
  );
};
