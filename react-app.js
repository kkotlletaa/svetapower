/* React-приложение для лендинга Svetapower */

// Товары каталога
const PRODUCTS = [
    { id: 'mramor', name: 'Мрамор', category: 'Classic', price: 1990, rating: 4.8, image: 'https://90f1661d-2ff4-4f29-b07c-0e47453ca691.selstorage.ru/site1082100/da57cbf2-f749-4da2-9bd4-3fa2b83a2c4e/da57cbf2-f749-4da2-9bd4-3fa2b83a2c4e-14737522.jpeg' },
    { id: 'tok-po-derevu', name: 'Ток по дереву', category: 'Nature', price: 2290, rating: 4.9, image: 'https://90f1661d-2ff4-4f29-b07c-0e47453ca691.selstorage.ru/site1082100/a46c18c0-5b53-4473-8371-250e2c9e170d/a46c18c0-5b53-4473-8371-250e2c9e170d-14737521.jpeg' },
    { id: 'lunnui-potok', name: 'Лунный поток', category: 'Sky', price: 1790, rating: 4.7, image: 'https://90f1661d-2ff4-4f29-b07c-0e47453ca691.selstorage.ru/site1082100/f3d3d5bc-0d60-4bcf-984a-ba1039b317bc/f3d3d5bc-0d60-4bcf-984a-ba1039b317bc-14737520.jpeg' },
    { id: 'pena', name: 'Пена', category: 'Ocean', price: 1490, rating: 4.5, image: 'https://90f1661d-2ff4-4f29-b07c-0e47453ca691.selstorage.ru/site1082100/d2776161-8537-4613-a189-38f405f8349f/d2776161-8537-4613-a189-38f405f8349f-14737518.jpeg' },
    { id: 'skorostnoi-zver', name: 'Скоростной зверь', category: 'Power', price: 2590, rating: 4.9, image: 'https://90f1661d-2ff4-4f29-b07c-0e47453ca691.selstorage.ru/site1082100/b28d5a46-d3dd-4a81-b201-7d8caea9fd7e/b28d5a46-d3dd-4a81-b201-7d8caea9fd7e-14737519.jpeg' },
    { id: 'iskra', name: 'Искра', category: 'Power', price: 1690, rating: 4.6, image: 'https://90f1661d-2ff4-4f29-b07c-0e47453ca691.selstorage.ru/site1082100/b28d5a46-d3dd-4a81-b201-7d8caea9fd7e/b28d5a46-d3dd-4a81-b201-7d8caea9fd7e-14737519.jpeg' },
    { id: 'grom', name: 'Гром', category: 'Power', price: 2890, rating: 4.9, image: 'https://90f1661d-2ff4-4f29-b07c-0e47453ca691.selstorage.ru/site1082100/a46c18c0-5b53-4473-8371-250e2c9e170d/a46c18c0-5b53-4473-8371-250e2c9e170d-14737521.jpeg' },
    { id: 'sever', name: 'Северное сияние', category: 'Sky', price: 2390, rating: 4.8, image: 'https://90f1661d-2ff4-4f29-b07c-0e47453ca691.selstorage.ru/site1082100/f3d3d5bc-0d60-4bcf-984a-ba1039b317bc/f3d3d5bc-0d60-4bcf-984a-ba1039b317bc-14737520.jpeg' },
    { id: 'les', name: 'Лесная тень', category: 'Nature', price: 1890, rating: 4.4, image: 'https://90f1661d-2ff4-4f29-b07c-0e47453ca691.selstorage.ru/site1082100/da57cbf2-f749-4da2-9bd4-3fa2b83a2c4e/da57cbf2-f749-4da2-9bd4-3fa2b83a2c4e-14737522.jpeg' },
    { id: 'volna', name: 'Глубокая волна', category: 'Ocean', price: 2090, rating: 4.7, image: 'https://90f1661d-2ff4-4f29-b07c-0e47453ca691.selstorage.ru/site1082100/d2776161-8537-4613-a189-38f405f8349f/d2776161-8537-4613-a189-38f405f8349f-14737518.jpeg' }
];

// Создание контекста корзины
const CartContext = React.createContext();

// Редьюсер для управления состоянием корзины
function cartReducer(state, action) {
    switch (action.type) {
        case 'add': {
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    )
                };
            }
            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1 }]
            };
        }
        case 'remove':
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload.id)
            };
        case 'increase':
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            };
        case 'decrease': {
            const nextItems = state.items
                .map(item => (item.id === action.payload.id ? { ...item, quantity: item.quantity - 1 } : item))
                .filter(item => item.quantity > 0);
            return { ...state, items: nextItems };
        }
        case 'clear':
            return { ...state, items: [] };
        case 'load':
            return { ...state, items: action.payload };
        default:
            return state;
    }
}

function loadCartItems() {
    try {
        const raw = localStorage.getItem('svetapower_cart_v1');
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

// Провайдер контекста корзины
function CartProvider({ children }) {
    const [state, dispatch] = React.useReducer(cartReducer, { items: [] }, (init) => ({
        ...init,
        items: loadCartItems()
    }));

    // Сохранение корзины в localStorage при каждом изменении
    React.useEffect(() => {
        try {
            localStorage.setItem('svetapower_cart_v1', JSON.stringify(state.items));
        } catch (e) {
            console.error('Failed to save cart to localStorage', e);
        }
    }, [state.items]);

    const value = { state, dispatch };
    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Хук для использования контекста корзины
function useCart() {
    const context = React.useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}

// Форматирование цены
function formatPrice(amount) {
    return new Intl.NumberFormat('ru-RU').format(amount) + ' ₽';
}

// Компонент карточки товара
const ProductCard = React.memo(function ({ product, onAdd }) {
    const { dispatch } = useCart();

    const handleAddToCart = React.useCallback(() => {
        dispatch({ type: 'add', payload: { id: product.id, name: product.name, price: product.price } });
        onAdd && onAdd(product);
    }, [dispatch, product, onAdd]);

    return (
        <div className="s-advantages-blocks-type-5__col sb-col_lg-4 sb-col_md-4 sb-col_sm-6 sb-col_xs-12">
            <div className="s-advantages-blocks-type-5__wrapper sb-text-white">
                <div className="sb-background-image sb-background" style={{ backgroundImage: `url(${product.image})` }}>
                    <div className="sb-background-overlay" style={{ opacity: 0.4 }}></div>
                </div>
                <div className="s-advantages-blocks-type-5__content sb-m-clear-bottom">
                    <div className="s-advantages-blocks-type-5__text sb-m-13-bottom">
                        <h5 className="sb-font-h5 sb-font-title sb-m-21-bottom">{product.name}</h5>
                        <div className="sb-font-p3">
                            • 2 порта<br/>
                            • Ёмкость 10000 mAh<br/>
                            • Поддержка быстрой зарядки
                        </div>
                    </div>
                    <button
                        className="sb-button-primary sb-button-primary_white s-advantages-blocks-type-5__button"
                        onClick={handleAddToCart}
                        style={{ backgroundColor: 'white' }}
                    >
                        Добавить в корзину
                    </button>
                </div>
            </div>
        </div>
    );
});

const CategoryButton = React.memo(function CategoryButton({ isActive, label, value, onSelect }) {
    const handleClick = React.useCallback(() => {
        onSelect && onSelect(value);
    }, [onSelect, value]);
    return (
        <button
            type="button"
            onClick={handleClick}
            style={{
                padding: '8px 12px',
                borderRadius: '999px',
                border: '1px solid rgba(0,0,0,0.18)',
                background: isActive ? '#1f2a1f' : '#fff',
                color: isActive ? '#fff' : '#111',
                cursor: 'pointer',
                fontWeight: 700
            }}
        >
            {label}
        </button>
    );
});

// Компонент каталога
function Catalog() {
    const [query, setQuery] = React.useState('');
    const [sort, setSort] = React.useState('name_asc'); // name_asc, price_asc, price_desc, rating_desc
    const [category, setCategory] = React.useState('all'); // all or category name

    const categories = React.useMemo(() => {
        const set = new Set(PRODUCTS.map(p => p.category).filter(Boolean));
        return ['all', ...Array.from(set).sort((a, b) => a.localeCompare(b, 'ru'))];
    }, []);

    // Оптимизация фильтрации и сортировки
    const filteredAndSortedProducts = React.useMemo(() => {
        let result = [...PRODUCTS];

        // Фильтрация по категории
        if (category !== 'all') {
            result = result.filter(p => p.category === category);
        }

        // Поиск
        if (query) {
            const lowerQuery = query.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(lowerQuery)
            );
        }

        // Сортировка
        result.sort((a, b) => {
            if (sort === 'name_asc') return a.name.localeCompare(b.name, 'ru');
            if (sort === 'price_asc') return a.price - b.price;
            if (sort === 'price_desc') return b.price - a.price;
            if (sort === 'rating_desc') return b.rating - a.rating;
            return 0;
        });

        return result;
    }, [query, sort, category]);

    const handleQueryChange = React.useCallback((e) => setQuery(e.target.value), []);
    const handleSortChange = React.useCallback((e) => setSort(e.target.value), []);
    const handleCategorySelect = React.useCallback((cat) => setCategory(cat), []);

    const handleProductAdd = React.useCallback(() => {
        // noop; kept for potential UX extension
    }, []);

    return (
        <section id="ntcdeoa" className="s-advantages-blocks-type-5 s-advantages-blocks-type-5_with-image sb-text-dark sb-padding-top_l sb-padding-bottom_l">
            <div className="sb-container sb-m-clear-bottom">
                <div className="s-advantages-blocks-type-5__controls">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '0 0 12px 0' }}>
                        <CategoryButton isActive={category === 'all'} label="Все" value="all" onSelect={handleCategorySelect} />
                        {categories
                            .filter(c => c !== 'all')
                            .map(cat => (
                                <CategoryButton
                                    key={cat}
                                    isActive={category === cat}
                                    label={cat}
                                    value={cat}
                                    onSelect={handleCategorySelect}
                                />
                            ))}
                    </div>
                    <input
                        type="text"
                        placeholder="Поиск по названию..."
                        value={query}
                        onChange={handleQueryChange}
                        style={{
                            padding: '8px',
                            margin: '0 10px 10px 0',
                            borderRadius: '8px',
                            border: '1px solid #ccc'
                        }}
                    />
                    <select
                        value={sort}
                        onChange={handleSortChange}
                        style={{
                            padding: '8px',
                            margin: '0 10px 10px 0',
                            borderRadius: '8px',
                            border: '1px solid #ccc'
                        }}
                    >
                        <option value="name_asc">По названию (А→Я)</option>
                        <option value="price_asc">По цене (дешевле)</option>
                        <option value="price_desc">По цене (дороже)</option>
                        <option value="rating_desc">По рейтингу</option>
                    </select>
                </div>
                <div className="s-advantages-blocks-type-5__list">
                    <div className="sb-row-square">
                        {filteredAndSortedProducts.map(product => (
                            <ProductCard key={product.id} product={product} onAdd={handleProductAdd} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// Компонент корзины
function Cart() {
    const { state, dispatch } = useCart();
    const [isOpen, setIsOpen] = React.useState(false);

    const total = React.useMemo(() => {
        return state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }, [state.items]);

    const itemsCount = React.useMemo(() => {
        return state.items.reduce((sum, item) => sum + item.quantity, 0);
    }, [state.items]);

    React.useEffect(() => {
        if (!isOpen) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prevOverflow || '';
        };
    }, [isOpen]);

    const handleCheckout = React.useCallback(() => {
        alert(`Заказ на сумму ${formatPrice(total)} оформлен!`);
        dispatch({ type: 'clear' });
        setIsOpen(false);
    }, [dispatch, total]);

    const handleClear = React.useCallback(() => {
        dispatch({ type: 'clear' });
    }, [dispatch]);

    return (
        <>
            {/* Кнопка открытой корзины */}
            <button
                className="sp-cart-fab"
                onClick={() => setIsOpen(true)}
                style={{
                    position: 'fixed',
                    left: '18px',
                    bottom: '18px',
                    zIndex: 9998,
                    border: '1px solid rgba(0,0,0,0.12)',
                    background: '#fff',
                    padding: '10px 14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    boxShadow: '0 12px 30px rgba(0,0,0,0.12)'
                }}
            >
                <span style={{ fontWeight: 900 }}>Корзина</span>
                <span className="sp-cart-fab__count" style={{
                    minWidth: '26px',
                    height: '22px',
                    borderRadius: '999px',
                    background: '#1f2a1f',
                    color: '#fff',
                    fontSize: '13px',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 8px'
                }}>
                    {itemsCount}
                </span>
            </button>

            {/* Выдвижная корзина */}
            {isOpen && (
                <aside
                    className="sp-cart-drawer"
                    style={{
                        position: 'fixed',
                        top: 0,
                        right: 0,
                        width: '420px',
                        maxWidth: 'calc(100vw - 20px)',
                        height: '100vh',
                        background: '#fff',
                        zIndex: 9999,
                        transition: 'right 0.25s ease',
                        boxShadow: '-18px 0 50px rgba(0,0,0,0.22)',
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <div className="sp-cart-drawer__header" style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '14px 16px',
                        borderBottom: '1px solid rgba(0,0,0,0.08)'
                    }}>
                        <div className="sp-cart-drawer__title" style={{
                            fontSize: '18px',
                            fontWeight: 800
                        }}>
                            Корзина
                        </div>
                        <button
                            className="sp-cart-drawer__close"
                            onClick={() => setIsOpen(false)}
                            style={{
                                border: 0,
                                background: 'transparent',
                                fontSize: '22px',
                                cursor: 'pointer'
                            }}
                        >
                            ×
                        </button>
                    </div>
                    <div className="sp-cart-drawer__items" style={{
                        padding: '14px 16px',
                        overflow: 'auto',
                        flex: 1
                    }}>
                        {state.items.length === 0 ? (
                            <div className="sp-cart-empty" style={{
                                color: 'rgba(0,0,0,0.6)',
                                textAlign: 'center',
                                padding: '28px 12px',
                                fontWeight: 600
                            }}>
                                Корзина пустая. Выберите товары.
                            </div>
                        ) : (
                            state.items.map(item => (
                                <div
                                    key={item.id}
                                    className="sp-cart-item"
                                    style={{
                                        border: '1px solid rgba(0,0,0,0.1)',
                                        borderRadius: '14px',
                                        padding: '12px 12px',
                                        display: 'grid',
                                        gridTemplateColumns: '1fr auto',
                                        gap: '10px',
                                        marginBottom: '10px'
                                    }}
                                >
                                    <div>
                                        <div className="sp-cart-item__name" style={{
                                            fontWeight: 800,
                                            marginBottom: '6px'
                                        }}>
                                            {item.name}
                                        </div>
                                        <div className="sp-qty" style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px'
                                        }}>
                                            <button
                                                className="sp-qty__btn sp-qty__minus"
                                                onClick={() => dispatch({ type: 'decrease', payload: { id: item.id } })}
                                                style={{
                                                    width: '34px',
                                                    height: '34px',
                                                    borderRadius: '10px',
                                                    border: '1px solid rgba(0,0,0,0.12)',
                                                    background: '#fff',
                                                    cursor: 'pointer',
                                                    fontSize: '18px',
                                                    lineHeight: 1
                                                }}
                                            >
                                                −
                                            </button>
                                            <div className="sp-qty__val" style={{
                                                minWidth: '30px',
                                                textAlign: 'center',
                                                fontWeight: 800
                                            }}>
                                                {item.quantity}
                                            </div>
                                            <button
                                                className="sp-qty__btn sp-qty__plus"
                                                onClick={() => dispatch({ type: 'increase', payload: { id: item.id } })}
                                                style={{
                                                    width: '34px',
                                                    height: '34px',
                                                    borderRadius: '10px',
                                                    border: '1px solid rgba(0,0,0,0.12)',
                                                    background: '#fff',
                                                    cursor: 'pointer',
                                                    fontSize: '18px',
                                                    lineHeight: 1
                                                }}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                    <div className="sp-cart-item__right" style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'flex-end',
                                        justifyContent: 'space-between',
                                        gap: '8px'
                                    }}>
                                        <div className="sp-cart-item__sum" style={{
                                            fontWeight: 900
                                        }}>
                                            {formatPrice(item.price * item.quantity)}
                                        </div>
                                        <button
                                            className="sp-cart-item__remove"
                                            onClick={() => dispatch({ type: 'remove', payload: { id: item.id } })}
                                            style={{
                                                border: 0,
                                                background: 'transparent',
                                                color: 'rgba(0,0,0,0.55)',
                                                cursor: 'pointer',
                                                textDecoration: 'underline',
                                                padding: 0,
                                                fontWeight: 600
                                            }}
                                        >
                                            Удалить
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    <div className="sp-cart-drawer__footer" style={{
                        borderTop: '1px solid rgba(0,0,0,0.08)',
                        padding: '14px 16px'
                    }}>
                        <div className="sp-cart-total" style={{
                            display: 'flex',
                            alignItems: 'baseline',
                            justifyContent: 'space-between',
                            fontWeight: 900,
                            marginBottom: '12px'
                        }}>
                            <span>Итого</span>
                            <span>{formatPrice(total)}</span>
                        </div>
                        <button
                            type="button"
                            onClick={handleClear}
                            style={{
                                width: '100%',
                                marginBottom: '10px',
                                border: '1px solid rgba(0,0,0,0.18)',
                                background: '#fff',
                                color: '#111',
                                borderRadius: '12px',
                                padding: '10px 14px',
                                fontWeight: 700,
                                cursor: 'pointer'
                            }}
                        >
                            Очистить корзину
                        </button>
                        <button
                            className="sp-primary"
                            onClick={handleCheckout}
                            style={{
                                width: '100%',
                                border: 0,
                                background: '#1f2a1f',
                                color: '#fff',
                                borderRadius: '12px',
                                padding: '12px 14px',
                                fontWeight: 700,
                                cursor: 'pointer'
                            }}
                        >
                            Оформить заявку
                        </button>
                    </div>
                </aside>
            )}
        </>
    );
}

// Инициализация React-приложения
window.initCatalog = function() {
    const root = document.getElementById('catalog-root');
    if (root) {
        const app = (
            <CartProvider>
                <Catalog />
                <Cart />
            </CartProvider>
        );
        if (ReactDOM && ReactDOM.createRoot) {
            ReactDOM.createRoot(root).render(app);
        } else {
            ReactDOM.render(app, root);
        }
    }
};