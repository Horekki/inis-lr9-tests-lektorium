import { useEffect, useState } from 'react'
import { Alert, AppBar, Box, Button, Container, Grid, Link, Toolbar, Typography } from '@mui/material'
import Logo from './components/Logo/Logo.jsx'
import CartIcon from './components/CartIcon/CartIcon.jsx'
import CartPanel from './components/CartPanel/CartPanel.jsx'
import ProductCard from './components/ProductCard/ProductCard.jsx'
import { fetchCourses } from './api/courses.js'
import courseImage from './assets/course.svg'

// Две «страницы» на hash (#cart / каталог) — роутер ради одного перехода не тянем
function useHash() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function App() {
  const hash = useHash()
  const [courses, setCourses] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    fetchCourses()
      .then((list) => {
        setCourses(list)
        setStatus('ok')
      })
      .catch(() => setStatus('error'))
  }, [])

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: 4 }}>
      <AppBar position="static" color="transparent" elevation={0} sx={{ mb: 3 }}>
        <Container maxWidth="md">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 1 }}>
            <Link href="#catalog" aria-label="Каталог">
              <Logo />
            </Link>
            <CartIcon />
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="md">
        {hash === '#cart' ? (
          <>
            <Button href="#catalog" sx={{ mb: 2 }}>
              ← В каталог
            </Button>
            <CartPanel />
          </>
        ) : (
          <>
            <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
              Каталог курсов
            </Typography>
            {status === 'loading' && <Typography>Загрузка каталога…</Typography>}
            {status === 'error' && (
              <Alert severity="error">
                Не удалось загрузить каталог. Проверьте, запущен ли API ЛР8.
              </Alert>
            )}
            {status === 'ok' && courses.length === 0 && (
              <Typography>Каталог пуст — добавьте курсы через API ЛР8 (POST /api/courses).</Typography>
            )}
            <Grid container spacing={{ xs: 2, sm: 3 }}>
              {courses.map((course) => (
                <Grid size={{ xs: 12, sm: 6 }} key={course._id}>
                  {/* shortcut: картинка всегда локальная, поле image из API не используем */}
                  <ProductCard
                    id={course._id}
                    title={course.title}
                    price={course.price}
                    image={courseImage}
                  />
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </Container>
    </Box>
  )
}

export default App
