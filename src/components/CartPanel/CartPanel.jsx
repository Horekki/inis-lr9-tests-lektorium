import { useDispatch, useSelector } from 'react-redux'
import {
  Button,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from '@mui/material'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import { clearCart, removeFromCart, selectTotal } from '../../store/cartSlice.js'

// Страница корзины: список позиций, итог и очистка; данные только из store
function CartPanel() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const message = useSelector((state) => state.cart.message)
  const total = useSelector(selectTotal)

  return (
    <Paper elevation={1} sx={{ p: { xs: 2, sm: 3 } }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Корзина
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {message}
      </Typography>
      {items.length === 0 ? (
        <Typography sx={{ my: 2 }}>Корзина пуста</Typography>
      ) : (
        <List aria-label="Позиции корзины">
          {items.map((item) => (
            <ListItem
              key={item.id}
              divider
              secondaryAction={
                <IconButton
                  edge="end"
                  aria-label={`Удалить ${item.title}`}
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  <DeleteOutlineIcon />
                </IconButton>
              }
            >
              <ListItemText
                primary={item.title}
                secondary={`${item.quantity} × ${item.price} BYN`}
              />
            </ListItem>
          ))}
        </List>
      )}
      <Typography variant="h6" color="primary" sx={{ my: 2 }} data-testid="cart-total">
        Итого: {total} BYN
      </Typography>
      <Button
        fullWidth
        variant="outlined"
        disabled={items.length === 0}
        onClick={() => dispatch(clearCart())}
      >
        Очистить корзину
      </Button>
    </Paper>
  )
}

export default CartPanel
