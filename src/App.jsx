import { useState } from "react";

const concepts = [
  {
    id: "dart",
    title: "1. Dart Language Mastery",
    color: "blue",
    icon: "🎯",
    topics: [
      {
        name: "Null Safety",
        explanation: "Null safety means Dart won't let you accidentally use a variable that might be null. It catches the error at compile time, not at runtime when your app crashes.",
        analogy: "🏦 Think of it like a bank ATM. Before giving money, the ATM checks if your account exists. Without null safety, the ATM would crash mid-transaction. With null safety, it checks BEFORE starting.",
        code: `// WITHOUT null safety (dangerous - can crash)
String name; // could be null!
print(name.length); // 💥 CRASH at runtime

// WITH null safety (safe)
String name = "John";       // must always have value
String? nickname = null;    // CAN be null (marked with ?)

// Safe ways to use nullable values
print(nickname?.length);         // returns null if nickname is null
print(nickname ?? "No nickname"); // fallback value
print(nickname!.length);         // force unwrap (use only if sure)

// Real-world example: User profile
class UserProfile {
  String name;          // required - user must have a name
  String? bio;          // optional - user may not have a bio
  int? age;             // optional

  UserProfile({required this.name, this.bio, this.age});
}

void showProfile(UserProfile user) {
  print(user.name);
  print(user.bio ?? "No bio added yet");
  print(user.age != null ? "\${user.age} years old" : "Age hidden");
}`,
        realExample: "In a social media app, a user's name is required but their profile bio is optional. Null safety forces you to handle the case where bio is empty — preventing crashes when displaying profiles."
      },
      {
        name: "async / await & Futures",
        explanation: "A Future represents a value that will be available later (like waiting for a server response). async/await makes async code look and behave like normal synchronous code — no confusing callbacks.",
        analogy: "🍕 Ordering pizza online. You place the order (start Future), continue watching TV (app stays responsive), and when the pizza arrives (Future completes) you eat (use the data). You don't stand at the door waiting the whole time.",
        code: `// WRONG way (app freezes while fetching)
// String data = fetchFromServer(); // can't do this!

// RIGHT way with Future + async/await
Future<String> fetchUserName(String userId) async {
  // simulate network delay
  await Future.delayed(Duration(seconds: 2));
  return "John Doe"; // returned after 2 seconds
}

// Using it in Flutter
class ProfileScreen extends StatefulWidget {
  @override
  _ProfileScreenState createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  String? userName;
  bool isLoading = true;

  @override
  void initState() {
    super.initState();
    loadUser();
  }

  Future<void> loadUser() async {
    final name = await fetchUserName("user123"); // waits without freezing UI
    setState(() {
      userName = name;
      isLoading = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    return isLoading
        ? CircularProgressIndicator()
        : Text("Welcome, \$userName!");
  }
}`,
        realExample: "In an e-commerce app, when you open the product page, the app fetches product details from a server. async/await lets the UI show a loading spinner while data loads — user can still scroll or go back."
      },
      {
        name: "Streams",
        explanation: "A Stream is a sequence of async events over time — like a river of data. Unlike Future (one value), Stream delivers multiple values continuously.",
        analogy: "📺 A live TV broadcast. You tune in (subscribe) and receive frames continuously. You can change channels (cancel) anytime. A Future is like downloading one movie — Stream is live TV.",
        code: `// Stream example: Real-time stock price
Stream<double> stockPriceStream(String symbol) async* {
  while (true) {
    await Future.delayed(Duration(seconds: 1));
    yield 150.0 + (DateTime.now().second % 10); // simulated price
  }
}

// In Flutter widget using StreamBuilder
StreamBuilder<double>(
  stream: stockPriceStream("AAPL"),
  builder: (context, snapshot) {
    if (snapshot.hasData) {
      return Text(
        "\$\${snapshot.data!.toStringAsFixed(2)}",
        style: TextStyle(fontSize: 24, color: Colors.green),
      );
    }
    return CircularProgressIndicator();
  },
)

// Firebase real-time example (most common use)
StreamBuilder<QuerySnapshot>(
  stream: FirebaseFirestore.instance
      .collection('messages')
      .orderBy('timestamp')
      .snapshots(), // <- this is a Stream!
  builder: (context, snapshot) {
    final messages = snapshot.data?.docs ?? [];
    return ListView.builder(
      itemCount: messages.length,
      itemBuilder: (ctx, i) => Text(messages[i]['text']),
    );
  },
)`,
        realExample: "WhatsApp uses Streams for real-time chat. When someone sends you a message, Firestore's stream emits a new event, StreamBuilder automatically rebuilds the chat UI — no manual refresh needed."
      },
      {
        name: "Isolates",
        explanation: "Flutter runs on a single thread (the main thread). If you do heavy computation there, the UI freezes. Isolates are separate threads that run code independently, communicate via messages.",
        analogy: "🏭 A factory with separate departments. The reception (UI thread) greets customers. When heavy lifting is needed, they call the warehouse (Isolate). Warehouse does the work and sends back results — reception never stops serving customers.",
        code: `import 'dart:isolate';

// Heavy computation that would freeze UI
List<int> findPrimes(int max) {
  List<int> primes = [];
  for (int i = 2; i <= max; i++) {
    bool isPrime = true;
    for (int j = 2; j < i; j++) {
      if (i % j == 0) { isPrime = false; break; }
    }
    if (isPrime) primes.add(i);
  }
  return primes;
}

// Simple way using compute()
Future<void> calculatePrimes() async {
  // compute() runs findPrimes in a separate Isolate
  // UI stays smooth!
  List<int> primes = await compute(findPrimes, 100000);
  print("Found \${primes.length} primes");
}

// Real-world use: parsing large JSON response
Future<List<Product>> parseProducts(String jsonString) async {
  return await compute(_parseInBackground, jsonString);
}

List<Product> _parseInBackground(String json) {
  final data = jsonDecode(json) as List;
  return data.map((e) => Product.fromJson(e)).toList();
}`,
        realExample: "An image editing app applies filters to a 12MP photo. Without Isolates, the UI freezes for 3-4 seconds. With compute(), the filter runs in a background Isolate while the UI shows a progress bar."
      }
    ],
    videos: [
      { label: "Dart Full Course", url: "https://www.youtube.com/watch?v=Ej_Pcr4uC2Q" },
      { label: "Async/Await Explained", url: "https://www.youtube.com/watch?v=SmTCmDMi4BY" },
    ]
  },
  {
    id: "widgets",
    title: "2. Flutter Widgets & UI",
    color: "purple",
    icon: "🧱",
    topics: [
      {
        name: "StatelessWidget vs StatefulWidget",
        explanation: "Every UI element in Flutter is a Widget. Stateless widgets are frozen in time — they display data given to them. Stateful widgets can change — they remember and update their own data.",
        analogy: "📸 A photo frame (StatelessWidget) — once set, it always shows the same photo. A digital photo frame (StatefulWidget) — it cycles through photos, changes when you press a button.",
        code: `// STATELESS: Just displays data - never changes on its own
class ProductCard extends StatelessWidget {
  final String name;
  final double price;
  final String imageUrl;

  const ProductCard({
    required this.name,
    required this.price,
    required this.imageUrl,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Column(children: [
        Image.network(imageUrl),
        Text(name, style: TextStyle(fontWeight: FontWeight.bold)),
        Text("\$\$price"),
      ]),
    );
  }
}

// STATEFUL: Remembers and changes its own data
class LikeButton extends StatefulWidget {
  @override
  _LikeButtonState createState() => _LikeButtonState();
}

class _LikeButtonState extends State<LikeButton> {
  bool isLiked = false;
  int likeCount = 0;

  void toggleLike() {
    setState(() {          // tells Flutter to rebuild
      isLiked = !isLiked;
      likeCount += isLiked ? 1 : -1;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Row(children: [
      IconButton(
        icon: Icon(isLiked ? Icons.favorite : Icons.favorite_border,
                   color: isLiked ? Colors.red : Colors.grey),
        onPressed: toggleLike,
      ),
      Text("\$likeCount"),
    ]);
  }
}`,
        realExample: "In Instagram, the post image is a StatelessWidget (never changes). The heart/like button is a StatefulWidget — it changes colour and count when tapped."
      },
      {
        name: "Widget Lifecycle",
        explanation: "StatefulWidgets go through a lifecycle — born, updated, and destroyed. Knowing each phase lets you initialise data correctly, respond to changes, and clean up resources.",
        analogy: "🌱 Like a plant: seed planted (initState) → grows (build) → reacts to weather changes (didUpdateWidget) → dies (dispose). You water it at the right phase — not after it's dead.",
        code: `class ChatScreen extends StatefulWidget {
  final String chatRoomId;
  const ChatScreen({required this.chatRoomId});

  @override
  _ChatScreenState createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  StreamSubscription? _subscription;
  List<Message> messages = [];
  ScrollController _scrollController = ScrollController();

  @override
  void initState() {
    super.initState();
    // Called ONCE when widget is inserted into tree
    // Perfect for: API calls, stream subscriptions, animation controllers
    _subscribeToMessages(widget.chatRoomId);
    print("Chat opened: \${widget.chatRoomId}");
  }

  @override
  void didUpdateWidget(ChatScreen oldWidget) {
    super.didUpdateWidget(oldWidget);
    // Called when PARENT rebuilds with new props
    if (oldWidget.chatRoomId != widget.chatRoomId) {
      _subscription?.cancel();
      _subscribeToMessages(widget.chatRoomId); // resubscribe to new chat
    }
  }

  void _subscribeToMessages(String roomId) {
    _subscription = getMessagesStream(roomId).listen((msg) {
      setState(() => messages.add(msg));
    });
  }

  @override
  void dispose() {
    // Called when widget is REMOVED from tree
    // ALWAYS cancel subscriptions and controllers here!
    _subscription?.cancel();   // prevent memory leak
    _scrollController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      controller: _scrollController,
      itemCount: messages.length,
      itemBuilder: (ctx, i) => MessageBubble(message: messages[i]),
    );
  }
}`,
        realExample: "A chat screen subscribes to a Firestore stream in initState (start listening when screen opens) and cancels it in dispose (stop listening when screen closes) — preventing ghost listeners and memory leaks."
      },
      {
        name: "Layouts: Row, Column, Stack",
        explanation: "Row arranges children horizontally. Column arranges them vertically. Stack layers children on top of each other. These three are the building blocks of every Flutter layout.",
        analogy: "🗂️ Row = books on a shelf (side by side). Column = books in a stack (top to bottom). Stack = books piled on top of each other (you see the top one but all are there).",
        code: `// E-commerce Product Page Layout
class ProductPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Column(  // vertical: image → details → button
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // STACK: Image with a "Sale" badge overlaid
        Stack(
          children: [
            Image.network("product.jpg", width: double.infinity, height: 300),
            Positioned(
              top: 16, left: 16,
              child: Container(
                color: Colors.red,
                padding: EdgeInsets.all(8),
                child: Text("SALE 20%", style: TextStyle(color: Colors.white)),
              ),
            ),
          ],
        ),

        Padding(
          padding: EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text("Nike Air Max", style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),

              // ROW: Price and rating side by side
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text("\$\$120.00", style: TextStyle(color: Colors.green, fontSize: 20)),
                  Row(children: [  // nested Row for stars
                    Icon(Icons.star, color: Colors.amber),
                    Text("4.8 (2.3k reviews)"),
                  ]),
                ],
              ),
            ],
          ),
        ),
      ],
    );
  }
}`,
        realExample: "Every product card on Amazon uses Column (title above price above button), Row (price next to rating), and Stack (badge over image). Master these 3 and you can build any screen."
      }
    ],
    videos: [
      { label: "Flutter Widget Lifecycle", url: "https://www.youtube.com/watch?v=tLqjvFKcGaM" },
      { label: "Flutter Layouts – Net Ninja", url: "https://www.youtube.com/playlist?list=PL4cUxeGkcC9jLYyp2Aoh6hcWuxFDX6PBJ" },
    ]
  },
  {
    id: "state",
    title: "3. State Management",
    color: "green",
    icon: "⚙️",
    topics: [
      {
        name: "What is State and why manage it?",
        explanation: "State is any data that can change and affect the UI. Poor state management leads to: data getting out of sync, needing to pass data through many widget layers (prop drilling), and hard-to-test code.",
        analogy: "🏪 A supermarket inventory system. Without proper management: different cashiers have different counts, shelves show wrong stock. With proper management: one central database, everyone reads/writes the same source of truth.",
        code: `// PROBLEM: Prop drilling - passing data through many layers
class AppRoot extends StatefulWidget {
  // ...
}
class _AppRootState extends State<AppRoot> {
  int cartCount = 0; // lives at top

  @override
  Widget build(BuildContext context) {
    return HomePage(cartCount: cartCount,  // pass down...
        onAdd: () => setState(() => cartCount++));
  }
}

class HomePage extends StatelessWidget {
  final int cartCount;
  final VoidCallback onAdd;
  // ...
  // just passing through, doesn't even use cartCount
  Widget build(ctx) => ProductList(cartCount: cartCount, onAdd: onAdd);
}

// This gets MESSY with 5+ levels deep!

// SOLUTION: State management (Provider example)
// Define state in one place
class CartProvider extends ChangeNotifier {
  int _count = 0;
  int get count => _count;

  void addItem() {
    _count++;
    notifyListeners(); // tells all listeners to rebuild
  }
}

// Any widget anywhere can access it directly
class CartIcon extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final cart = context.watch<CartProvider>();
    return Badge(label: Text("\${cart.count}"), child: Icon(Icons.shopping_cart));
  }
}

class AddToCartButton extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: () => context.read<CartProvider>().addItem(),
      child: Text("Add to Cart"),
    );
  }
}`,
        realExample: "In an Amazon-like app, the cart count badge in the top bar and the 'Add to Cart' button on the product page are far apart in the widget tree. State management lets both access the same cart data without passing it through every widget in between."
      },
      {
        name: "BLoC Pattern",
        explanation: "BLoC (Business Logic Component) completely separates UI from business logic. UI sends Events → BLoC processes them → emits States → UI rebuilds. This makes your app testable, predictable, and scalable.",
        analogy: "🏦 A bank system. Customer (UI) submits a withdrawal form (Event). Bank's system (BLoC) validates it, processes it, updates records → sends back a receipt (State). Customer's app just shows the receipt. The bank's internal logic is completely hidden.",
        code: `// 1. EVENTS - what the user does
abstract class AuthEvent {}
class LoginRequested extends AuthEvent {
  final String email, password;
  LoginRequested(this.email, this.password);
}
class LogoutRequested extends AuthEvent {}

// 2. STATES - what the UI should show
abstract class AuthState {}
class AuthInitial extends AuthState {}
class AuthLoading extends AuthState {}
class AuthAuthenticated extends AuthState {
  final User user;
  AuthAuthenticated(this.user);
}
class AuthError extends AuthState {
  final String message;
  AuthError(this.message);
}

// 3. BLOC - processes events, emits states
class AuthBloc extends Bloc<AuthEvent, AuthState> {
  final AuthRepository _repo;
  AuthBloc(this._repo) : super(AuthInitial()) {
    on<LoginRequested>(_onLogin);
    on<LogoutRequested>(_onLogout);
  }

  Future<void> _onLogin(LoginRequested event, Emitter<AuthState> emit) async {
    emit(AuthLoading()); // show spinner
    try {
      final user = await _repo.login(event.email, event.password);
      emit(AuthAuthenticated(user)); // success
    } catch (e) {
      emit(AuthError(e.toString())); // show error
    }
  }

  Future<void> _onLogout(LogoutRequested event, Emitter<AuthState> emit) async {
    await _repo.logout();
    emit(AuthInitial());
  }
}

// 4. UI - just send events and react to states
class LoginScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return BlocConsumer<AuthBloc, AuthState>(
      listener: (ctx, state) {
        if (state is AuthAuthenticated) Navigator.pushNamed(ctx, '/home');
        if (state is AuthError) ScaffoldMessenger.of(ctx)
            .showSnackBar(SnackBar(content: Text(state.message)));
      },
      builder: (ctx, state) {
        if (state is AuthLoading) return CircularProgressIndicator();
        return LoginForm(
          onSubmit: (email, pass) => context.read<AuthBloc>()
              .add(LoginRequested(email, pass)),
        );
      },
    );
  }
}`,
        realExample: "Spotify's login flow: user taps 'Login' (Event) → BLoC calls auth API → emits Loading (spinner shows) → emits Authenticated (navigates to home) or Error (shows 'Wrong password'). The UI has zero knowledge of how auth works."
      },
      {
        name: "Riverpod",
        explanation: "Riverpod is a more modern state management solution. It's compile-safe (no runtime errors), doesn't need BuildContext to read providers, supports async out of the box, and has excellent dev tools.",
        analogy: "☁️ Cloud storage for your app state. Instead of passing a USB drive (props) between people, everyone accesses the same cloud folder. You can read/write from anywhere without knowing where others are.",
        code: `import 'package:flutter_riverpod/flutter_riverpod.dart';

// 1. Define providers (global but scoped)
final userProvider = FutureProvider<User>((ref) async {
  final repo = ref.read(userRepositoryProvider);
  return repo.getCurrentUser();
});

final cartProvider = StateNotifierProvider<CartNotifier, List<CartItem>>((ref) {
  return CartNotifier();
});

class CartNotifier extends StateNotifier<List<CartItem>> {
  CartNotifier() : super([]);

  void addItem(Product product) {
    state = [...state, CartItem(product: product, quantity: 1)];
  }

  void removeItem(String productId) {
    state = state.where((item) => item.product.id != productId).toList();
  }

  double get totalPrice =>
      state.fold(0, (sum, item) => sum + item.product.price * item.quantity);
}

// 2. Use in widgets - no BuildContext juggling!
class CartScreen extends ConsumerWidget {
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final cartItems = ref.watch(cartProvider);
    final notifier = ref.read(cartProvider.notifier);

    return Column(children: [
      ListView.builder(
        itemCount: cartItems.length,
        itemBuilder: (ctx, i) => CartItemTile(
          item: cartItems[i],
          onRemove: () => notifier.removeItem(cartItems[i].product.id),
        ),
      ),
      Text("Total: \$\${notifier.totalPrice.toStringAsFixed(2)}"),
    ]);
  }
}

// Async data with automatic loading/error handling
class UserProfileWidget extends ConsumerWidget {
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final userAsync = ref.watch(userProvider);
    return userAsync.when(
      loading: () => CircularProgressIndicator(),
      error: (err, _) => Text("Error: \$err"),
      data: (user) => Text("Hello, \${user.name}!"),
    );
  }
}`,
        realExample: "A food delivery app's cart (add items, remove items, calculate total) and user profile (async data from API) — Riverpod handles both with minimal code and auto-manages loading/error states."
      }
    ],
    videos: [
      { label: "BLoC Full Tutorial – Reso Coder", url: "https://www.youtube.com/watch?v=oxeYeMHVLII" },
      { label: "Riverpod Complete Guide", url: "https://www.youtube.com/watch?v=vtGCteFkCCE" },
    ]
  },
  {
    id: "arch",
    title: "4. Clean Architecture",
    color: "orange",
    icon: "🏛️",
    topics: [
      {
        name: "Clean Architecture Layers",
        explanation: "Clean Architecture splits your app into 3 layers. Each layer has one job and dependencies always point inward — outer layers can use inner, but inner never knows about outer.",
        analogy: "🍰 A layered cake. Top (Presentation) is the icing — pretty, what users see. Middle (Domain) is the sponge — the core substance. Bottom (Data) is the base — where ingredients come from. You can change the icing without touching the sponge.",
        code: `// ─────────────────────────────────────────────
// DOMAIN LAYER (pure Dart, no Flutter/Firebase!)
// ─────────────────────────────────────────────

// Entity: core business object
class Product {
  final String id;
  final String name;
  final double price;
  final bool inStock;
  Product({required this.id, required this.name,
           required this.price, required this.inStock});
}

// Repository Interface: contract for data
abstract class ProductRepository {
  Future<List<Product>> getProducts();
  Future<Product> getProductById(String id);
}

// Use Case: one business operation
class GetProductsUseCase {
  final ProductRepository repository;
  GetProductsUseCase(this.repository);

  Future<List<Product>> execute() {
    return repository.getProducts(); // doesn't know HOW
  }
}

// ─────────────────────────────────────────────
// DATA LAYER (knows about API, Firebase, DB)
// ─────────────────────────────────────────────
class ProductRepositoryImpl implements ProductRepository {
  final ProductRemoteDataSource remote;
  final ProductLocalDataSource local;

  ProductRepositoryImpl({required this.remote, required this.local});

  @override
  Future<List<Product>> getProducts() async {
    try {
      final products = await remote.fetchProducts(); // try API first
      await local.cacheProducts(products);           // cache locally
      return products;
    } catch (e) {
      return local.getCachedProducts(); // fallback to cache if offline
    }
  }
}

// ─────────────────────────────────────────────
// PRESENTATION LAYER (Flutter widgets + BLoC)
// ─────────────────────────────────────────────
class ProductBloc extends Bloc<ProductEvent, ProductState> {
  final GetProductsUseCase getProducts;
  ProductBloc(this.getProducts) : super(ProductInitial()) {
    on<FetchProducts>((event, emit) async {
      emit(ProductLoading());
      try {
        final products = await getProducts.execute();
        emit(ProductLoaded(products));
      } catch (e) {
        emit(ProductError(e.toString()));
      }
    });
  }
}`,
        realExample: "Netflix uses clean architecture: Presentation shows movies in a grid (Flutter/React). Domain has 'Get Recommended Movies' use case. Data fetches from Netflix API or device cache. Changing from REST to GraphQL only affects the Data layer — Domain and Presentation unchanged."
      },
      {
        name: "Dependency Injection with GetIt",
        explanation: "DI means classes receive their dependencies instead of creating them. This makes classes independent, swappable, and testable. GetIt is a service locator — a global registry where you register and find dependencies.",
        analogy: "🏨 A hotel concierge (GetIt). You don't go find your own room, food, or taxi — you ask the concierge and they provide it. If the hotel changes taxi companies, you still get a taxi — you don't need to know the difference.",
        code: `// service_locator.dart
import 'package:get_it/get_it.dart';

final sl = GetIt.instance; // service locator

void setupDependencies() {
  // Data sources
  sl.registerLazySingleton<ProductRemoteDataSource>(
    () => ProductRemoteDataSourceImpl(sl<Dio>()),
  );
  sl.registerLazySingleton<ProductLocalDataSource>(
    () => ProductLocalDataSourceImpl(sl<HiveBox>()),
  );

  // Repository
  sl.registerLazySingleton<ProductRepository>(
    () => ProductRepositoryImpl(
      remote: sl<ProductRemoteDataSource>(),
      local: sl<ProductLocalDataSource>(),
    ),
  );

  // Use Cases
  sl.registerLazySingleton(() => GetProductsUseCase(sl<ProductRepository>()));

  // BLoC
  sl.registerFactory(() => ProductBloc(sl<GetProductsUseCase>()));
}

// main.dart
void main() {
  setupDependencies();
  runApp(MyApp());
}

// In your screen - just ask for what you need
class ProductsScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return BlocProvider(
      create: (_) => sl<ProductBloc>()..add(FetchProducts()),
      child: ProductList(),
    );
  }
}

// ✅ TESTING: Swap real with mock easily
void setupTestDependencies() {
  sl.registerLazySingleton<ProductRepository>(
    () => MockProductRepository(), // swap to mock!
  );
}`,
        realExample: "A banking app registers the real PaymentGateway in production. In testing, you register MockPaymentGateway — tests run without real money being moved, same code, different implementation injected."
      }
    ],
    videos: [
      { label: "Clean Architecture Flutter – Reso Coder", url: "https://www.youtube.com/watch?v=KjE2IDphA_U" },
      { label: "GetIt Dependency Injection", url: "https://www.youtube.com/watch?v=vBT-FhgMaWM" },
    ]
  },
  {
    id: "firebase",
    title: "5. Firebase & Networking",
    color: "red",
    icon: "🔥",
    topics: [
      {
        name: "REST API with Dio",
        explanation: "Most Flutter apps talk to a backend via HTTP. Dio is a powerful HTTP client that handles interceptors (auto-add auth tokens), retry logic, cancellation, and better error handling than the basic http package.",
        analogy: "📬 Dio is like a professional courier service with tracking, insurance, and guaranteed delivery. The basic http package is like putting a letter in a postbox — works, but no extras.",
        code: `// api_client.dart
import 'package:dio/dio.dart';

class ApiClient {
  late Dio _dio;

  ApiClient() {
    _dio = Dio(BaseOptions(
      baseUrl: 'https://api.myapp.com/v1',
      connectTimeout: Duration(seconds: 10),
      receiveTimeout: Duration(seconds: 15),
    ));

    // Interceptor: auto-add auth token to every request
    _dio.interceptors.add(InterceptorsWrapper(
      onRequest: (options, handler) async {
        final token = await SecureStorage.getToken();
        options.headers['Authorization'] = 'Bearer \$token';
        return handler.next(options);
      },
      onError: (error, handler) async {
        // Auto-refresh token if 401
        if (error.response?.statusCode == 401) {
          await AuthService.refreshToken();
          return handler.resolve(await _retry(error.requestOptions));
        }
        return handler.next(error);
      },
    ));
  }

  Future<List<Product>> getProducts({int page = 1}) async {
    try {
      final response = await _dio.get('/products',
          queryParameters: {'page': page, 'limit': 20});
      return (response.data['items'] as List)
          .map((e) => Product.fromJson(e))
          .toList();
    } on DioException catch (e) {
      if (e.type == DioExceptionType.connectionTimeout) {
        throw NetworkException('No internet connection');
      }
      throw ServerException(e.response?.data['message'] ?? 'Unknown error');
    }
  }
}`,
        realExample: "Every Uber API call includes your auth token (Interceptor adds it automatically). If token expires mid-session, the interceptor silently refreshes it and retries — you never get logged out unexpectedly."
      },
      {
        name: "Firebase Firestore",
        explanation: "Firestore is a NoSQL cloud database that supports real-time sync. Data is stored as documents inside collections. Changes on the server instantly reflect in all connected clients.",
        analogy: "📋 A shared Google Doc. Multiple people (devices) are viewing and editing at the same time. When one person types, everyone sees the change instantly. The document is always in sync.",
        code: `// firestore_service.dart
class FirestoreService {
  final _db = FirebaseFirestore.instance;

  // ── CREATE ──────────────────────────
  Future<void> createPost(Post post) async {
    await _db.collection('posts').doc(post.id).set(post.toJson());
  }

  // ── READ ONCE ───────────────────────
  Future<List<Post>> getPosts() async {
    final snapshot = await _db.collection('posts')
        .orderBy('createdAt', descending: true)
        .limit(20)
        .get();
    return snapshot.docs.map((doc) => Post.fromJson(doc.data())).toList();
  }

  // ── REAL-TIME STREAM ─────────────────
  Stream<List<Post>> watchPosts() {
    return _db.collection('posts')
        .orderBy('createdAt', descending: true)
        .snapshots()
        .map((snap) => snap.docs
            .map((doc) => Post.fromJson(doc.data())).toList());
  }

  // ── UPDATE ──────────────────────────
  Future<void> likePost(String postId, String userId) async {
    await _db.collection('posts').doc(postId).update({
      'likes': FieldValue.arrayUnion([userId]), // atomic array add
      'likeCount': FieldValue.increment(1),     // atomic increment
    });
  }

  // ── DELETE ──────────────────────────
  Future<void> deletePost(String postId) async {
    await _db.collection('posts').doc(postId).delete();
  }
}

// In your widget
class FeedScreen extends StatelessWidget {
  final _service = FirestoreService();

  @override
  Widget build(BuildContext context) {
    return StreamBuilder<List<Post>>(
      stream: _service.watchPosts(),
      builder: (ctx, snap) {
        if (!snap.hasData) return CircularProgressIndicator();
        return ListView.builder(
          itemCount: snap.data!.length,
          itemBuilder: (ctx, i) => PostCard(post: snap.data![i]),
        );
      },
    );
  }
}`,
        realExample: "Instagram's feed uses Firestore real-time streams. When someone likes your photo, your like counter updates instantly on their device — no polling, no refresh. Firebase pushes the change to all subscribers."
      }
    ],
    videos: [
      { label: "Dio HTTP Client Tutorial", url: "https://www.youtube.com/watch?v=cxg6ZSvSobQ" },
      { label: "Firebase Flutter Full Course", url: "https://www.youtube.com/watch?v=sfA3NWDBPZ4" },
    ]
  },
  {
    id: "animations",
    title: "6. Animations",
    color: "pink",
    icon: "✨",
    topics: [
      {
        name: "Implicit vs Explicit Animations",
        explanation: "Implicit animations handle everything automatically — just change a value and Flutter smoothly transitions. Explicit animations give you full control: start, stop, loop, reverse, chain sequences.",
        analogy: "🚗 Implicit = cruise control. Set speed, car manages acceleration. Explicit = manual gear shift. You control every gear change, timing, and rev count.",
        code: `// ── IMPLICIT: Just change value, Flutter animates ──────
class AnimatedProductCard extends StatefulWidget {
  @override
  _AnimatedProductCardState createState() => _AnimatedProductCardState();
}

class _AnimatedProductCardState extends State<AnimatedProductCard> {
  bool _isExpanded = false;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () => setState(() => _isExpanded = !_isExpanded),
      child: AnimatedContainer(
        duration: Duration(milliseconds: 300),
        curve: Curves.easeInOut,
        height: _isExpanded ? 200 : 80,   // Flutter animates this change
        width: _isExpanded ? 300 : 150,
        decoration: BoxDecoration(
          color: _isExpanded ? Colors.blue : Colors.grey[300],
          borderRadius: BorderRadius.circular(_isExpanded ? 20 : 8),
        ),
        child: AnimatedOpacity(
          duration: Duration(milliseconds: 200),
          opacity: _isExpanded ? 1.0 : 0.5,
          child: Text("Product Details"),
        ),
      ),
    );
  }
}

// ── EXPLICIT: Full control for complex animations ────
class PulsingCartButton extends StatefulWidget {
  @override
  _PulsingCartButtonState createState() => _PulsingCartButtonState();
}

class _PulsingCartButtonState extends State<PulsingCartButton>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _scaleAnim;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: Duration(milliseconds: 400),
    );
    _scaleAnim = Tween<double>(begin: 1.0, end: 1.3)
        .chain(CurveTween(curve: Curves.elasticOut))
        .animate(_controller);
  }

  void _onAddToCart() {
    _controller.forward().then((_) => _controller.reverse());
    // add to cart logic...
  }

  @override
  void dispose() { _controller.dispose(); super.dispose(); }

  @override
  Widget build(BuildContext context) {
    return ScaleTransition(
      scale: _scaleAnim,
      child: FloatingActionButton(
        onPressed: _onAddToCart,
        child: Icon(Icons.add_shopping_cart),
      ),
    );
  }
}`,
        realExample: "When you add to cart on Amazon, the cart icon does a quick bounce/pulse (explicit animation with elasticOut curve). Product cards expand smoothly when tapped (implicit AnimatedContainer)."
      },
      {
        name: "Hero Animation",
        explanation: "Hero animation creates a seamless transition of a widget from one screen to another. The widget 'flies' from its original position to its destination. No manual animation needed — just matching tags.",
        analogy: "🦸 Like a superhero teleporting. The same person appears in one city, then flies across to another city. The viewer sees the continuous journey — it's clearly the same entity moving.",
        code: `// SCREEN 1: Product List
class ProductListScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return GridView.builder(
      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2),
      itemBuilder: (ctx, i) => GestureDetector(
        onTap: () => Navigator.push(ctx,
          MaterialPageRoute(builder: (_) => ProductDetailScreen(product: products[i]))),
        child: Hero(
          tag: 'product-image-\${products[i].id}', // unique tag
          child: Image.network(products[i].imageUrl, fit: BoxFit.cover),
        ),
      ),
    );
  }
}

// SCREEN 2: Product Detail
class ProductDetailScreen extends StatelessWidget {
  final Product product;
  const ProductDetailScreen({required this.product});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(children: [
        Hero(
          tag: 'product-image-\${product.id}', // SAME tag = it "flies" here
          child: Image.network(product.imageUrl, height: 350, width: double.infinity),
        ),
        Text(product.name, style: TextStyle(fontSize: 24)),
        Text("\$\${product.price}"),
      ]),
    );
  }
}`,
        realExample: "On Google Play Store, tapping an app's icon causes it to smoothly expand to fill the detail screen. That's a Hero animation — the icon flies from the list and becomes the header image on the detail page."
      }
    ],
    videos: [
      { label: "Flutter Animations Full Guide", url: "https://www.youtube.com/watch?v=GXIJJkq_H8g" },
      { label: "Hero Animations – Flutter", url: "https://www.youtube.com/watch?v=Be9UH1kXFDw" },
    ]
  },
  {
    id: "testing",
    title: "7. Testing",
    color: "indigo",
    icon: "🧪",
    topics: [
      {
        name: "Unit Tests",
        explanation: "Unit tests verify a single function or class in complete isolation — no UI, no network, no database. You replace real dependencies with mocks so the test only checks one thing at a time.",
        analogy: "🔩 Testing a car engine on a workbench before putting it in the car. You connect it to a power source (mock), spin it up, and check it produces the right RPM — without needing the whole car assembled.",
        code: `// cart_notifier_test.dart
import 'package:flutter_test/flutter_test.dart';
import 'package:mocktail/mocktail.dart';

class MockProductRepository extends Mock implements ProductRepository {}

void main() {
  group('CartNotifier', () {
    late CartNotifier cartNotifier;

    setUp(() => cartNotifier = CartNotifier());

    test('adds item to cart', () {
      final product = Product(id: '1', name: 'Shoes', price: 99.99);
      cartNotifier.addItem(product);
      expect(cartNotifier.state.length, 1);
      expect(cartNotifier.state.first.product.name, 'Shoes');
    });

    test('calculates total correctly', () {
      cartNotifier.addItem(Product(id: '1', name: 'A', price: 50.0));
      cartNotifier.addItem(Product(id: '2', name: 'B', price: 30.0));
      expect(cartNotifier.totalPrice, 80.0);
    });

    test('removes item from cart', () {
      cartNotifier.addItem(Product(id: '1', name: 'A', price: 50.0));
      cartNotifier.removeItem('1');
      expect(cartNotifier.state, isEmpty);
    });
  });

  group('AuthBloc', () {
    late AuthBloc authBloc;
    late MockAuthRepository mockRepo;

    setUp(() {
      mockRepo = MockAuthRepository();
      authBloc = AuthBloc(mockRepo);
    });

    test('emits [Loading, Authenticated] on successful login', () async {
      final user = User(id: '1', name: 'John');
      when(() => mockRepo.login(any(), any())).thenAnswer((_) async => user);

      authBloc.add(LoginRequested('john@test.com', 'pass123'));

      await expectLater(
        authBloc.stream,
        emitsInOrder([AuthLoading(), AuthAuthenticated(user)]),
      );
    });

    test('emits [Loading, AuthError] on failed login', () async {
      when(() => mockRepo.login(any(), any()))
          .thenThrow(Exception('Invalid credentials'));

      authBloc.add(LoginRequested('bad@email.com', 'wrong'));

      await expectLater(
        authBloc.stream,
        emitsInOrder([AuthLoading(), isA<AuthError>()]),
      );
    });
  });
}`,
        realExample: "Paytm tests its payment calculation logic with unit tests — verifying that applying a 10% coupon to a ₹500 order gives ₹450, with taxes correct. No real payment is processed, no UI rendered. Pure logic verified instantly."
      },
      {
        name: "Widget Tests",
        explanation: "Widget tests render a single widget in a simulated environment and let you simulate user interactions — taps, scrolls, text input — then assert what the UI shows. No real device needed.",
        analogy: "🎭 A rehearsal on an empty stage with fake props. Actors (widgets) perform their lines (render), you simulate the audience clapping (user tap), and check the actor reacts correctly — without building the whole theatre.",
        code: `// like_button_test.dart
import 'package:flutter_test/flutter_test.dart';

testWidgets('LikeButton toggles correctly on tap', (tester) async {
  await tester.pumpWidget(
    MaterialApp(home: Scaffold(body: LikeButton())),
  );

  // Assert initial state
  expect(find.byIcon(Icons.favorite_border), findsOneWidget);
  expect(find.text('0'), findsOneWidget);

  // Simulate tap
  await tester.tap(find.byType(IconButton));
  await tester.pump(); // trigger rebuild

  // Assert after first tap (liked)
  expect(find.byIcon(Icons.favorite), findsOneWidget);
  expect(find.text('1'), findsOneWidget);

  // Tap again to unlike
  await tester.tap(find.byType(IconButton));
  await tester.pump();

  expect(find.byIcon(Icons.favorite_border), findsOneWidget);
  expect(find.text('0'), findsOneWidget);
});

// Testing a form widget
testWidgets('LoginForm shows error when email is empty', (tester) async {
  await tester.pumpWidget(
    MaterialApp(home: Scaffold(body: LoginForm())),
  );

  // Leave email empty, tap login
  await tester.tap(find.text('Login'));
  await tester.pump();

  // Error message should appear
  expect(find.text('Email is required'), findsOneWidget);
});

// Testing async widget (loading → data)
testWidgets('ProductList shows items after loading', (tester) async {
  await tester.pumpWidget(
    ProviderScope(
      overrides: [
        productProvider.overrideWith((_) => MockProductNotifier()),
      ],
      child: MaterialApp(home: ProductList()),
    ),
  );

  // Loading state
  expect(find.byType(CircularProgressIndicator), findsOneWidget);

  await tester.pumpAndSettle(); // wait for async

  // Data state
  expect(find.text('Nike Air Max'), findsOneWidget);
  expect(find.byType(CircularProgressIndicator), findsNothing);
});`,
        realExample: "Zomato tests their search bar widget — verifying that typing 'Pizza' shows pizza suggestions, clearing the text resets results, and tapping a suggestion navigates correctly — all without a real device or network."
      },
      {
        name: "Integration Tests",
        explanation: "Integration tests run the full app on a real device or emulator, testing complete user journeys end-to-end — real navigation, real state changes, real UI interactions across multiple screens.",
        analogy: "🚗 A full test drive on real roads. The car is completely assembled, engine running, real traffic conditions. You test the whole journey: start engine → drive → park — exactly as a customer would experience it.",
        code: `// integration_test/login_flow_test.dart
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  group('Login Flow', () {
    testWidgets('user can log in and see home screen', (tester) async {
      await tester.pumpWidget(MyApp());
      await tester.pumpAndSettle();

      // Assert we're on the login screen
      expect(find.text('Welcome Back'), findsOneWidget);

      // Enter credentials
      await tester.enterText(
          find.byKey(Key('email_field')), 'test@example.com');
      await tester.enterText(
          find.byKey(Key('password_field')), 'password123');

      // Tap login
      await tester.tap(find.byKey(Key('login_button')));
      await tester.pumpAndSettle(); // wait for navigation + API

      // Assert we navigated to home
      expect(find.text('Home'), findsOneWidget);
      expect(find.text('Welcome, John!'), findsOneWidget);
    });

    testWidgets('shows error on wrong credentials', (tester) async {
      await tester.pumpWidget(MyApp());
      await tester.pumpAndSettle();

      await tester.enterText(find.byKey(Key('email_field')), 'wrong@email.com');
      await tester.enterText(find.byKey(Key('password_field')), 'badpass');
      await tester.tap(find.byKey(Key('login_button')));
      await tester.pumpAndSettle();

      expect(find.text('Invalid email or password'), findsOneWidget);
      expect(find.text('Home'), findsNothing); // did NOT navigate
    });
  });
}`,
        realExample: "Before releasing a new version of a banking app, integration tests simulate the full flow: open app → login with biometrics → check balance → transfer money → verify confirmation screen. If any step fails, the release is blocked."
      }
    ],
    videos: [
      { label: "Flutter Testing Tutorial – Reso Coder", url: "https://www.youtube.com/watch?v=hUAUAkIZmX0" },
      { label: "Unit Tests with Mocktail", url: "https://www.youtube.com/watch?v=5BFlo9k3KNU" },
    ]
  },
  {
    id: "cicd",
    title: "8. CI/CD Pipeline",
    color: "yellow",
    icon: "🚀",
    topics: [
      {
        name: "What is CI/CD and Why Does It Matter?",
        explanation: "CI (Continuous Integration) means every code change is automatically built and tested. CD (Continuous Delivery/Deployment) means passing builds are automatically packaged and deployed. Together they eliminate manual, error-prone release processes.",
        analogy: "🏭 A car assembly line. Every part (code change) added to the line is automatically inspected (CI). If it passes, it moves forward and the car gets automatically shipped to the dealership (CD). No human manually checks and ships each car — the factory does it every time.",
        code: `# .github/workflows/flutter_ci.yml
# Runs automatically on every push to main or pull request

name: Flutter CI/CD

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  # ── JOB 1: Run Tests ──────────────────────────
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Flutter
        uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.19.0'

      - name: Install dependencies
        run: flutter pub get

      - name: Analyze code (lint)
        run: flutter analyze

      - name: Run unit & widget tests
        run: flutter test --coverage

      - name: Check code coverage > 80%
        run: |
          COVERAGE=\$(grep -Po 'LF:\\K[0-9]+' coverage/lcov.info | awk '{sum+=\$1} END{print sum}')
          echo "Coverage: \$COVERAGE%"

  # ── JOB 2: Build Android ──────────────────────
  build_android:
    needs: test  # only runs if tests pass
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: subosito/flutter-action@v2

      - name: Build Android App Bundle
        run: flutter build appbundle --release

      - name: Sign APK
        run: |
          echo "\${{ secrets.KEYSTORE_BASE64 }}" | base64 --decode > keystore.jks
          flutter build apk --release \\
            --dart-define=ENV=production

      - name: Upload to Play Store (Internal Track)
        uses: r0adkll/upload-google-play@v1
        with:
          serviceAccountJsonPlainText: \${{ secrets.SERVICE_ACCOUNT_JSON }}
          packageName: com.myapp.flutter
          releaseFiles: build/app/outputs/bundle/release/*.aab
          track: internal

  # ── JOB 3: Build iOS ──────────────────────────
  build_ios:
    needs: test
    runs-on: macos-latest  # iOS builds MUST run on Mac
    steps:
      - uses: actions/checkout@v3
      - uses: subosito/flutter-action@v2

      - name: Install pods
        run: cd ios && pod install

      - name: Build iOS IPA
        run: flutter build ipa --release \\
          --export-options-plist=ios/ExportOptions.plist

      - name: Upload to TestFlight
        uses: apple-actions/upload-testflight-build@v1
        with:
          app-path: build/ios/ipa/*.ipa
          issuer-id: \${{ secrets.APPSTORE_ISSUER_ID }}
          api-key-id: \${{ secrets.APPSTORE_KEY_ID }}
          api-private-key: \${{ secrets.APPSTORE_PRIVATE_KEY }}`,
        realExample: "When a developer at Swiggy pushes code to main, GitHub Actions automatically runs 500+ tests, builds the Android and iOS apps, and uploads them to internal testers — all within 15 minutes, without anyone manually building or uploading."
      },
      {
        name: "Environment Flavors (Dev / Staging / Production)",
        explanation: "Flavors let you build different versions of your app from the same codebase — each with its own API URL, Firebase project, app icon, and bundle ID. This prevents test data from polluting your live production app.",
        analogy: "☕ A coffee shop with a training kitchen (dev), a tasting room (staging), and the main restaurant (production). Same recipes (code), different ingredients and audiences. Mistakes in training never affect paying customers.",
        code: `// lib/config/app_config.dart
enum Environment { dev, staging, production }

class AppConfig {
  final Environment env;
  final String apiBaseUrl;
  final String firebaseProjectId;
  final String appName;

  const AppConfig({
    required this.env,
    required this.apiBaseUrl,
    required this.firebaseProjectId,
    required this.appName,
  });

  static const dev = AppConfig(
    env: Environment.dev,
    apiBaseUrl: 'https://dev-api.myapp.com',
    firebaseProjectId: 'myapp-dev',
    appName: 'MyApp DEV',
  );

  static const staging = AppConfig(
    env: Environment.staging,
    apiBaseUrl: 'https://staging-api.myapp.com',
    firebaseProjectId: 'myapp-staging',
    appName: 'MyApp Staging',
  );

  static const production = AppConfig(
    env: Environment.production,
    apiBaseUrl: 'https://api.myapp.com',
    firebaseProjectId: 'myapp-prod',
    appName: 'MyApp',
  );
}

// main_dev.dart
void main() {
  runApp(MyApp(config: AppConfig.dev));
}

// main_production.dart
void main() {
  runApp(MyApp(config: AppConfig.production));
}

// Run dev build:      flutter run -t lib/main_dev.dart
// Run prod build:     flutter run -t lib/main_production.dart
// Build prod bundle:  flutter build appbundle -t lib/main_production.dart

// Access config anywhere via InheritedWidget or Provider
class MyApp extends StatelessWidget {
  final AppConfig config;
  const MyApp({required this.config});

  @override
  Widget build(BuildContext context) {
    return Provider.value(
      value: config,
      child: MaterialApp(
        title: config.appName,
        home: HomeScreen(),
      ),
    );
  }
}`,
        realExample: "Uber has three app flavors. Dev flavor hits a sandbox server where drivers and rides are fake — engineers test freely. Staging mirrors production exactly for QA testing. Production is what 100 million users use. Same codebase, different configs."
      },
      {
        name: "Codemagic — Flutter-Specific CI/CD",
        explanation: "Codemagic is a CI/CD platform built specifically for Flutter. It handles Flutter SDK setup, code signing, build distribution, and store uploads with minimal configuration — much simpler than setting up GitHub Actions from scratch.",
        analogy: "✈️ Codemagic is like a private jet charter. GitHub Actions is building your own plane. Both get you there, but Codemagic is pre-configured for Flutter's specific journey — iOS signing, Android keystore, store uploads — out of the box.",
        code: `# codemagic.yaml - placed in project root
workflows:
  flutter-release:
    name: Flutter Release Build
    environment:
      flutter: 3.19.0
      xcode: latest
      cocoapods: default
      vars:
        BUNDLE_ID: "com.mycompany.myapp"
      groups:
        - google_play_credentials   # secret env group
        - app_store_credentials

    triggering:
      events:
        - tag                        # triggers on git tag push
      tag_patterns:
        - pattern: 'v*'              # e.g. v1.2.0

    scripts:
      - name: Install dependencies
        script: flutter pub get

      - name: Run tests
        script: flutter test

      - name: Set build number
        script: |
          BUILD_NUMBER=\$((BUILD_NUMBER + 1))
          echo "Build: \$BUILD_NUMBER"

      - name: Build Android
        script: |
          flutter build appbundle --release \\
            --build-number=\$BUILD_NUMBER

      - name: Build iOS
        script: |
          flutter build ipa --release \\
            --build-number=\$BUILD_NUMBER \\
            --export-options-plist=/Users/builder/export_options.plist

    artifacts:
      - build/**/outputs/**/*.aab
      - build/**/outputs/**/*.apk
      - build/ios/ipa/*.ipa

    publishing:
      google_play:
        credentials: \$GCLOUD_SERVICE_ACCOUNT_CREDENTIALS
        track: internal
        submit_as_draft: true

      app_store_connect:
        api_key: \$APP_STORE_CONNECT_PRIVATE_KEY
        key_id: \$APP_STORE_CONNECT_KEY_IDENTIFIER
        issuer_id: \$APP_STORE_CONNECT_ISSUER_ID
        submit_to_testflight: true`,
        realExample: "A startup with a 2-person Flutter team uses Codemagic so neither engineer spends time on DevOps. When they push a git tag like 'v2.1.0', Codemagic builds both iOS and Android, runs tests, and uploads to both stores automatically — in about 20 minutes."
      }
    ],
    videos: [
      { label: "Flutter CI/CD with GitHub Actions", url: "https://www.youtube.com/watch?v=jPFjDJgRh1g" },
      { label: "Codemagic Flutter Tutorial", url: "https://www.youtube.com/watch?v=3s4gNB2JuKM" },
    ]
  },
  {
    id: "platform",
    title: "8. Platform Channels & Deployment",
    color: "teal",
    icon: "📱",
    topics: [
      {
        name: "Platform Channels",
        explanation: "Flutter can't do everything natively (biometrics, Bluetooth, AR). Platform Channels let you call native iOS (Swift) or Android (Kotlin) code from Flutter and get results back.",
        analogy: "🌍 An interpreter between two people speaking different languages. Flutter (English) speaks to the interpreter (Platform Channel) who translates for the native platform (Japanese). Result comes back translated.",
        code: `// ── FLUTTER SIDE ───────────────────────────────
class BiometricService {
  static const _channel = MethodChannel('com.myapp/biometric');

  Future<bool> authenticate() async {
    try {
      final bool result = await _channel.invokeMethod('authenticate', {
        'reason': 'Please authenticate to access your account',
      });
      return result;
    } on PlatformException catch (e) {
      print("Biometric error: \${e.message}");
      return false;
    }
  }
}

// ── ANDROID SIDE (Kotlin) ───────────────────────
// MainActivity.kt
class MainActivity : FlutterActivity() {
  private val CHANNEL = "com.myapp/biometric"

  override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
    super.configureFlutterEngine(flutterEngine)
    MethodChannel(flutterEngine.dartExecutor.binaryMessenger, CHANNEL)
      .setMethodCallHandler { call, result ->
        when (call.method) {
          "authenticate" -> {
            val reason = call.argument<String>("reason") ?: ""
            authenticateWithBiometric(reason) { success ->
              if (success) result.success(true)
              else result.error("AUTH_FAILED", "Authentication failed", null)
            }
          }
          else -> result.notImplemented()
        }
      }
  }
}

// Usage in Flutter
class SecureScreen extends StatelessWidget {
  final _bio = BiometricService();

  Future<void> _accessSecureContent(BuildContext context) async {
    final authenticated = await _bio.authenticate();
    if (authenticated) {
      Navigator.pushNamed(context, '/secure-content');
    }
  }
}`,
        realExample: "Banking apps like Chase use Platform Channels for Face ID / fingerprint authentication. Flutter can't access the Secure Enclave directly — it calls native iOS/Android code through a MethodChannel."
      }
    ],
    videos: [
      { label: "Platform Channels – Official Flutter", url: "https://www.youtube.com/watch?v=OEEYlzMiDqI" },
      { label: "Flutter App Deployment Guide", url: "https://www.youtube.com/watch?v=6E9b2nAVB1s" },
    ]
  }
];

const colorMap = {
  blue: { bg: "bg-blue-50", border: "border-blue-200", badge: "bg-blue-100 text-blue-800", header: "bg-blue-600", light: "bg-blue-100" },
  purple: { bg: "bg-purple-50", border: "border-purple-200", badge: "bg-purple-100 text-purple-800", header: "bg-purple-600", light: "bg-purple-100" },
  green: { bg: "bg-green-50", border: "border-green-200", badge: "bg-green-100 text-green-800", header: "bg-green-600", light: "bg-green-100" },
  orange: { bg: "bg-orange-50", border: "border-orange-200", badge: "bg-orange-100 text-orange-800", header: "bg-orange-600", light: "bg-orange-100" },
  red: { bg: "bg-red-50", border: "border-red-200", badge: "bg-red-100 text-red-800", header: "bg-red-600", light: "bg-red-100" },
  pink: { bg: "bg-pink-50", border: "border-pink-200", badge: "bg-pink-100 text-pink-800", header: "bg-pink-600", light: "bg-pink-100" },
  teal: { bg: "bg-teal-50", border: "border-teal-200", badge: "bg-teal-100 text-teal-800", header: "bg-teal-600", light: "bg-teal-100" },
  indigo: { bg: "bg-indigo-50", border: "border-indigo-200", badge: "bg-indigo-100 text-indigo-800", header: "bg-indigo-600", light: "bg-indigo-100" },
  yellow: { bg: "bg-yellow-50", border: "border-yellow-200", badge: "bg-yellow-100 text-yellow-800", header: "bg-yellow-500", light: "bg-yellow-100" },
  gray: { bg: "bg-gray-50", border: "border-gray-200", badge: "bg-gray-100 text-gray-800", header: "bg-gray-600", light: "bg-gray-100" },
};

const YTBtn = ({ url, label }) => (
  <a href={url} target="_blank" rel="noopener noreferrer"
    className="inline-flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap">
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 flex-shrink-0">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1C4.5 20.5 12 20.5 12 20.5s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z" />
    </svg>
    {label}
  </a>
);

export default function App() {
  const [selectedSection, setSelectedSection] = useState(null);
  const [openTopics, setOpenTopics] = useState({});
  const [showCode, setShowCode] = useState({});

  const toggleTopic = k => setOpenTopics(p => ({ ...p, [k]: !p[k] }));
  const toggleCode = k => setShowCode(p => ({ ...p, [k]: !p[k] }));

  if (selectedSection) {
    const sec = concepts.find(c => c.id === selectedSection);
    const c = colorMap[sec.color];
    return (
      <div className="min-h-screen bg-gray-100">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <button onClick={() => setSelectedSection(null)}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4 font-medium">
            ← Back to All Topics
          </button>
          <div className={`rounded-2xl border ${c.border} overflow-hidden mb-6`}>
            <div className={`${c.header} text-white px-6 py-4`}>
              <h2 className="text-xl font-bold">{sec.icon} {sec.title}</h2>
            </div>
          </div>

          <div className="space-y-4">
            {sec.topics.map((topic, ti) => {
              const topicKey = `${sec.id}-${ti}`;
              const isOpen = openTopics[topicKey] !== false; // open by default
              const codeOpen = showCode[topicKey];
              return (
                <div key={ti} className={`rounded-xl border ${c.border} bg-white overflow-hidden`}>
                  <button className={`w-full flex items-center justify-between px-5 py-4 ${c.light} text-left`}
                    onClick={() => toggleTopic(topicKey)}>
                    <span className="font-bold text-gray-800">{topic.name}</span>
                    <span className="text-gray-500">{isOpen ? "▲" : "▼"}</span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 space-y-4">
                      {/* Explanation */}
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">📖 What it is</p>
                        <p className="text-sm text-gray-700 leading-relaxed">{topic.explanation}</p>
                      </div>

                      {/* Analogy */}
                      <div className={`${c.bg} border ${c.border} rounded-lg px-4 py-3`}>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">💡 Real-World Analogy</p>
                        <p className="text-sm text-gray-700 italic leading-relaxed">{topic.analogy}</p>
                      </div>

                      {/* Real Example */}
                      <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3">
                        <p className="text-xs font-bold text-green-700 uppercase tracking-wide mb-1">🌍 Real App Example</p>
                        <p className="text-sm text-green-800 leading-relaxed">{topic.realExample}</p>
                      </div>

                      {/* Code Toggle */}
                      <div>
                        <button onClick={() => toggleCode(topicKey)}
                          className="flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors mb-2">
                          <span>{"</>"}</span>
                          {codeOpen ? "Hide Code Example" : "Show Code Example"}
                        </button>
                        {codeOpen && (
                          <div className="bg-gray-900 rounded-xl overflow-auto">
                            <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700">
                              <span className="text-xs text-gray-400 font-mono">dart</span>
                              <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                              </div>
                            </div>
                            <pre className="text-xs text-green-300 p-4 overflow-x-auto leading-relaxed font-mono whitespace-pre">{topic.code}</pre>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* YouTube Videos */}
          <div className="mt-6 bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm font-bold text-gray-700 mb-3">▶️ Watch to Learn This Topic Faster</p>
            <div className="flex flex-wrap gap-2">
              {sec.videos.map((v, i) => <YTBtn key={i} url={v.url} label={v.label} />)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Flutter Developer Guide</h1>
          <p className="text-gray-500 mt-1 text-sm">Every concept explained with analogies, real-world examples & code</p>
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            {["📖 Explanations", "💡 Analogies", "🌍 Real Examples", "💻 Code", "▶️ YouTube"].map(tag => (
              <span key={tag} className="text-xs bg-white border border-gray-200 text-gray-600 px-2 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {concepts.map((sec) => {
            const c = colorMap[sec.color];
            return (
              <button key={sec.id} onClick={() => setSelectedSection(sec.id)}
                className={`w-full text-left rounded-xl border ${c.border} bg-white hover:shadow-md transition-all overflow-hidden group`}>
                <div className="flex items-center gap-4 p-5">
                  <div className={`text-3xl w-14 h-14 rounded-xl ${c.light} flex items-center justify-center flex-shrink-0`}>
                    {sec.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-base">{sec.title}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{sec.topics.length} concepts with analogies, examples & code</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {sec.topics.map((t, i) => (
                        <span key={i} className={`text-xs px-2 py-0.5 rounded-full ${c.badge} font-medium`}>{t.name}</span>
                      ))}
                    </div>
                  </div>
                  <span className="text-gray-400 group-hover:text-gray-700 text-lg transition-colors">→</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm font-bold text-blue-800 mb-1">🗺️ Recommended Study Order</p>
          <p className="text-xs text-blue-700 leading-relaxed">
            Dart → Widgets & UI → State Management → Clean Architecture → Firebase & Networking → Animations → Testing → Platform Channels
          </p>
        </div>
      </div>
    </div>
  );
}