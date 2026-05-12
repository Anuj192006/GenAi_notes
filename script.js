const py = (...lines) => lines.join("\n");
const ascii = (...lines) => lines.join("\n");

const lectures = [];

lectures.push({
  id: "lecture-1",
  number: 1,
  title: "Introduction to Machine Learning",
  overview:
    "This lecture builds the vocabulary of the entire course. The goal is to clearly separate AI, ML, and deep learning, then understand the common learning styles and task types that appear again and again in exams and practicals.",
  focus: ["Foundations", "High MCQ weight", "Theory + coding"],
  sections: [
    {
      title: "ML vs Traditional Programming",
      summary:
        "Traditional programming writes the rules by hand; machine learning learns the rules from examples.",
      intuition: [
        "In normal programming, a human studies the problem and writes explicit instructions such as 'if marks > 40 then pass'. In machine learning, we give many examples to the computer and let it learn the mapping on its own.",
        "A good beginner picture is this: traditional programming is rule-writing, while machine learning is pattern-learning. When rules are too many, too hidden, or too messy, ML becomes useful."
      ],
      definitions: [
        { term: "Data", meaning: "Raw facts or observations such as numbers, images, text, or clicks." },
        { term: "Rule", meaning: "A hand-written instruction that tells the computer what to do in a specific case." },
        { term: "Feature", meaning: "An input variable used by a model to make a prediction, for example age, salary, or email words." },
        { term: "Label", meaning: "The correct answer attached to training data, such as spam or not spam." }
      ],
      theory: [
        "Traditional programming follows the pipeline: Data + Rules -> Output. The quality depends on how well the programmer can anticipate every case. This works well when the logic is clear, stable, and easy to write.",
        "Machine learning follows the pipeline: Data + Correct Outputs -> Learned Model. After training, the model acts like a compressed set of rules discovered from patterns in data. This is powerful when the underlying relationship is complex, uncertain, or changes across examples."
      ],
      math: [
        "Traditional programming does not optimize a loss. It directly executes fixed rules.",
        "Machine learning usually learns a function f(x) by minimizing a loss: model = argmin_theta (1/n) * sum L(y_i, f(x_i; theta)).",
        "The parameter vector theta stores what the model has learned from data."
      ],
      diagram: ascii(
        "Traditional programming",
        "[Data] + [Rules written by human] -> [Output]",
        "",
        "Machine learning",
        "[Data] + [Correct output examples] -> [Learning algorithm] -> [Model]",
        "[New data] + [Model] -> [Prediction]"
      ),
      example: [
        "A spam filter is a classic example. In a rule-based system, the programmer may write rules like 'if subject contains free then spam'. This breaks when spammers change wording.",
        "In ML, we feed many emails labeled as spam or ham. The model learns which words, patterns, and combinations strongly indicate spam, even if the exact message changes."
      ],
      codeTitle: "Rule-based logic versus a learned spam classifier",
      code: py(
        "import pandas as pd",
        "from sklearn.feature_extraction.text import CountVectorizer",
        "from sklearn.linear_model import LogisticRegression",
        "",
        "data = pd.DataFrame({",
        '    "text": ["free cash now", "project meeting tomorrow", "win big prize", "submit assignment today"],',
        '    "label": [1, 0, 1, 0]',
        "})",
        "",
        "def rule_based(message):",
        '    spam_words = {"free", "win", "prize", "cash"}',
        "    tokens = set(message.lower().split())",
        "    return 1 if tokens & spam_words else 0",
        "",
        'sample = "free project cash"',
        'print("Rule-based prediction:", rule_based(sample))',
        "",
        "vectorizer = CountVectorizer()",
        'X = vectorizer.fit_transform(data["text"])',
        'y = data["label"]',
        "",
        "model = LogisticRegression(max_iter=1000)",
        "model.fit(X, y)",
        'prediction = model.predict(vectorizer.transform([sample]))[0]',
        'print("ML prediction:", prediction)'
      ),
      codeExplanation: [
        "Line 1 imports Pandas so we can keep the toy dataset in a table-like structure.",
        "Lines 2-3 import a text vectorizer and a logistic regression classifier from scikit-learn.",
        "Lines 5-8 create four labeled email examples where 1 means spam and 0 means normal.",
        "Lines 10-13 define a hand-written rule system. It simply checks whether any spam word appears in the message.",
        "Lines 15-16 test the rule-based system on one sample string.",
        "Lines 18-20 convert text into numeric word counts because ML models need numbers, not raw strings.",
        "Lines 22-24 train a logistic regression model and predict on the same sample. The learned model uses patterns from data instead of manually written rules."
      ],
      viva: [
        "Traditional programming is better when rules are explicit and stable.",
        "ML is preferred when writing all rules manually is difficult.",
        "Features are inputs; labels are correct outputs.",
        "Training means learning model parameters from examples."
      ],
      mistakes: [
        "Saying ML completely removes the need for human thinking. Humans still choose data, features, and evaluation strategy.",
        "Assuming ML always beats rule-based systems. Small or well-defined problems can be solved better with rules.",
        "Confusing the training algorithm with the final trained model."
      ],
      pitfalls: [
        "Pitfall: training on low-quality labels teaches wrong patterns. Mitigation: audit labels and collect representative data.",
        "Pitfall: model learns shortcuts from biased data. Mitigation: inspect features, evaluate on new populations, and monitor drift."
      ],
      revision: [
        "Traditional programming = rules first.",
        "Machine learning = examples first.",
        "ML learns parameters by minimizing loss.",
        "Use ML when rules are complex or hidden."
      ]
    },
    {
      title: "Difference Between AI, ML, and Deep Learning",
      summary:
        "AI is the broadest field, ML is a subset that learns from data, and deep learning is a subset of ML that uses multi-layer neural networks.",
      intuition: [
        "Think of three nested circles. The biggest circle is AI, which means building systems that show intelligent behavior. Inside AI sits ML, where the system improves using data. Inside ML sits deep learning, where neural networks with many layers learn rich patterns automatically.",
        "A calculator can be part of an AI system without learning. A linear regression model learns from data, so it is ML. A transformer-based language model is deep learning because it uses large neural architectures."
      ],
      definitions: [
        { term: "Artificial Intelligence", meaning: "A broad field focused on building machines that can perform tasks requiring human-like intelligence." },
        { term: "Machine Learning", meaning: "A branch of AI where systems improve their behavior by learning patterns from data." },
        { term: "Deep Learning", meaning: "A branch of ML that uses neural networks with multiple layers to learn hierarchical representations." },
        { term: "Representation", meaning: "An internal numeric form of data that a model uses to reason or predict." }
      ],
      theory: [
        "AI includes rule-based expert systems, search algorithms, planning, robotics, and learning systems. So not every AI system is ML-based.",
        "ML models usually depend on manually chosen features or simpler structures, while deep learning often learns useful features directly from raw data such as images, audio, and text.",
        "Deep learning became popular because more data, faster GPUs, and better architectures made it possible to train large neural networks effectively."
      ],
      math: [
        "A simple ML model may look like y_hat = w^T x + b.",
        "A deep learning model applies repeated layers: h_1 = g(W_1 x + b_1), h_2 = g(W_2 h_1 + b_2), ..., y_hat = W_k h_(k-1) + b_k.",
        "More layers allow the model to learn more abstract patterns."
      ],
      diagram: ascii(
        "AI",
        "+-- Rule-based systems",
        "+-- Search / planning",
        "+-- Machine Learning",
        "    +-- Linear models",
        "    +-- Trees",
        "    +-- Deep Learning",
        "        +-- CNN",
        "        +-- RNN",
        "        +-- Transformers"
      ),
      example: [
        "In a self-driving car, path planning can use classical AI ideas, lane detection can use deep learning, and speed prediction can use simpler ML models.",
        "This shows that AI is the umbrella term, not a single algorithm."
      ],
      codeTitle: "Comparing a classical ML model and a small deep learning model",
      code: py(
        "from sklearn.datasets import load_iris",
        "from sklearn.model_selection import train_test_split",
        "from sklearn.linear_model import LogisticRegression",
        "import torch",
        "import torch.nn as nn",
        "",
        "iris = load_iris()",
        "X_train, X_test, y_train, y_test = train_test_split(",
        "    iris.data, iris.target, test_size=0.2, random_state=42",
        ")",
        "",
        "ml_model = LogisticRegression(max_iter=1000)",
        "ml_model.fit(X_train, y_train)",
        'print("ML accuracy:", ml_model.score(X_test, y_test))',
        "",
        "X_train_t = torch.tensor(X_train, dtype=torch.float32)",
        "y_train_t = torch.tensor(y_train, dtype=torch.long)",
        "X_test_t = torch.tensor(X_test, dtype=torch.float32)",
        "y_test_t = torch.tensor(y_test, dtype=torch.long)",
        "",
        "dl_model = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3))",
        "optimizer = torch.optim.Adam(dl_model.parameters(), lr=0.01)",
        "loss_fn = nn.CrossEntropyLoss()",
        "",
        "for _ in range(120):",
        "    optimizer.zero_grad()",
        "    loss = loss_fn(dl_model(X_train_t), y_train_t)",
        "    loss.backward()",
        "    optimizer.step()",
        "",
        "with torch.no_grad():",
        "    preds = dl_model(X_test_t).argmax(dim=1)",
        '    print("Deep learning accuracy:", (preds == y_test_t).float().mean().item())'
      ),
      codeExplanation: [
        "Lines 1-5 import the Iris dataset, a classical linear model, and PyTorch building blocks.",
        "Lines 7-10 load the data and split it into training and testing parts.",
        "Lines 12-14 train a logistic regression model, which is machine learning but not deep learning.",
        "Lines 16-19 convert NumPy arrays into PyTorch tensors because neural networks operate on tensors.",
        "Lines 21-23 build a small neural network with one hidden layer. This makes it a deep learning example.",
        "Lines 25-29 run the training loop: clear gradients, compute loss, backpropagate, and update weights.",
        "Lines 31-33 evaluate the neural network and compare its accuracy with the simpler ML model."
      ],
      viva: [
        "All deep learning is ML, but not all ML is deep learning.",
        "All ML is inside AI, but AI also includes non-learning systems.",
        "Deep learning uses multi-layer neural networks.",
        "AI is the broad umbrella term."
      ],
      mistakes: [
        "Using AI and ML as if they mean exactly the same thing.",
        "Saying deep learning is separate from ML instead of a subset.",
        "Thinking a model becomes deep learning only when it is very accurate. Depth refers to architecture, not score."
      ],
      pitfalls: [
        "Pitfall: using deep learning on tiny datasets can overfit badly. Mitigation: start with simpler ML baselines first.",
        "Pitfall: ignoring compute cost and latency of deep models. Mitigation: choose the smallest model that solves the problem."
      ],
      revision: [
        "AI is the umbrella.",
        "ML learns from data.",
        "Deep learning uses multiple neural layers.",
        "Nested relationship: AI -> ML -> DL."
      ]
    },
    {
      title: "Types of Learning: Supervised, Unsupervised, Semi-Supervised, Reinforcement",
      summary:
        "These categories differ by how much feedback the model receives during learning.",
      intuition: [
        "If every training example has the correct answer, it is supervised learning. If the data has no labels and the model must discover structure, it is unsupervised learning.",
        "Semi-supervised learning sits in the middle: a small labeled set plus a large unlabeled set. Reinforcement learning is different because an agent learns by interacting with an environment and receiving rewards or penalties over time."
      ],
      definitions: [
        { term: "Supervised Learning", meaning: "Learning from input-output pairs where the correct answer is known." },
        { term: "Unsupervised Learning", meaning: "Learning patterns or structure from unlabeled data." },
        { term: "Semi-Supervised Learning", meaning: "Learning from a small labeled dataset together with a larger unlabeled dataset." },
        { term: "Reinforcement Learning", meaning: "Learning a policy through trial, error, and reward signals." }
      ],
      theory: [
        "Supervised learning is common in classification and regression. The loss compares predictions with true labels.",
        "Unsupervised learning does not have target labels. It focuses on grouping, compression, anomaly detection, or discovering latent structure.",
        "Semi-supervised learning is useful when labels are expensive but raw data is abundant. Reinforcement learning matters when decisions affect future states, such as games or robotics."
      ],
      math: [
        "Supervised objective: minimize (1/n) * sum L(y_i, f(x_i)).",
        "K-means unsupervised objective: minimize sum over points of ||x_i - mu_cluster(i)||^2.",
        "Reinforcement learning objective: maximize expected cumulative reward E[sum gamma^t r_t]."
      ],
      diagram: ascii(
        "Labeled data available?  Yes -> Supervised",
        "Labeled data available?  No  -> Unsupervised",
        "Few labels + many unlabeled samples -> Semi-supervised",
        "Agent acts, environment responds with reward -> Reinforcement"
      ),
      example: [
        "Predicting house price from past sales is supervised because past prices are known. Customer segmentation is unsupervised because there may be no correct labels.",
        "Labeling medical scans is costly, so semi-supervised methods can use a few expert labels and many unlabeled scans. A chess engine learning moves from rewards is reinforcement learning."
      ],
      codeTitle: "Small examples of four learning styles",
      code: py(
        "import numpy as np",
        "from sklearn.datasets import load_iris, make_blobs",
        "from sklearn.cluster import KMeans",
        "from sklearn.semi_supervised import LabelSpreading",
        "from sklearn.linear_model import LogisticRegression",
        "",
        "iris = load_iris()",
        "supervised_model = LogisticRegression(max_iter=1000).fit(iris.data, iris.target)",
        'print("Supervised classes:", supervised_model.predict(iris.data[:3]))',
        "",
        "X_blobs, _ = make_blobs(n_samples=12, centers=3, random_state=42)",
        "clusters = KMeans(n_clusters=3, random_state=42, n_init=10).fit_predict(X_blobs)",
        'print("Unsupervised clusters:", clusters[:5])',
        "",
        "semi_labels = np.full_like(iris.target, fill_value=-1)",
        "semi_labels[:15] = iris.target[:15]",
        "semi_model = LabelSpreading().fit(iris.data, semi_labels)",
        'print("Semi-supervised labels:", semi_model.transduction_[:5])',
        "",
        "rewards = np.array([1.0, 0.4])",
        "chosen_action = np.argmax(rewards)",
        'print("Reinforcement idea: choose action with highest expected reward ->", chosen_action)'
      ),
      codeExplanation: [
        "Lines 1-5 import datasets and models for different learning paradigms.",
        "Lines 7-9 fit a supervised classifier because the Iris dataset provides true labels.",
        "Lines 11-13 use K-means to discover cluster structure without needing labels.",
        "Lines 15-18 hide most labels with -1 and use LabelSpreading to infer the missing labels, which is semi-supervised learning.",
        "Lines 20-22 show the reinforcement learning idea in a compact way: an agent prefers the action with larger expected reward."
      ],
      viva: [
        "Supervised learning uses labeled data.",
        "Unsupervised learning finds hidden structure.",
        "Semi-supervised learning is useful when labels are expensive.",
        "Reinforcement learning optimizes long-term reward, not just immediate accuracy."
      ],
      mistakes: [
        "Calling clustering a supervised method.",
        "Thinking reinforcement learning requires a label for every sample. It uses reward feedback instead.",
        "Ignoring the cost of label collection when selecting a learning setup."
      ],
      pitfalls: [
        "Pitfall: pseudo-labeling wrong unlabeled samples can amplify errors. Mitigation: use confidence thresholds and validation checks.",
        "Pitfall: reward design in reinforcement learning can produce strange behavior. Mitigation: carefully define reward signals and constraints."
      ],
      revision: [
        "Supervised = labels.",
        "Unsupervised = no labels.",
        "Semi-supervised = few labels + many unlabeled.",
        "Reinforcement = actions + rewards over time."
      ]
    },
    {
      title: "Types of ML Tasks: Classification, Regression, Clustering",
      summary:
        "Task type depends on the form of the output you want to predict or discover.",
      intuition: [
        "If the answer is a category such as pass/fail or spam/ham, the task is classification. If the answer is a number such as salary or temperature, the task is regression.",
        "If there is no target answer and we only want to group similar points, the task is clustering."
      ],
      definitions: [
        { term: "Classification", meaning: "Predicting a discrete class label such as yes/no or dog/cat." },
        { term: "Regression", meaning: "Predicting a continuous numeric value such as price or distance." },
        { term: "Clustering", meaning: "Grouping similar data points without using target labels." },
        { term: "Decision Boundary", meaning: "The surface that separates one class from another in feature space." }
      ],
      theory: [
        "Classification models learn boundaries between classes. Metrics such as accuracy, precision, recall, and F1 are common.",
        "Regression models learn how numeric outputs change with inputs. Metrics such as MAE, MSE, RMSE, and R-squared are used.",
        "Clustering is exploratory. The model tries to discover structure rather than predict a known answer."
      ],
      math: [
        "Classification output: y in {0, 1, 2, ...}.",
        "Regression output: y in R.",
        "K-means clustering objective: minimize within-cluster squared distance."
      ],
      diagram: ascii(
        "Input data -> choose task by output type",
        "Category output -> Classification",
        "Numeric output  -> Regression",
        "No output label -> Clustering"
      ),
      example: [
        "Email spam detection is classification, house price prediction is regression, and customer grouping by buying behavior is clustering.",
        "In exams, always mention the nature of the target variable because that is the quickest way to identify the task."
      ],
      codeTitle: "One compact script for classification, regression, and clustering",
      code: py(
        "from sklearn.datasets import make_classification, make_regression, make_blobs",
        "from sklearn.linear_model import LogisticRegression, LinearRegression",
        "from sklearn.cluster import KMeans",
        "",
        "X_cls, y_cls = make_classification(n_samples=100, n_features=4, random_state=42)",
        "clf = LogisticRegression(max_iter=1000).fit(X_cls, y_cls)",
        'print("Classification prediction:", clf.predict(X_cls[:3]))',
        "",
        "X_reg, y_reg = make_regression(n_samples=100, n_features=3, noise=12, random_state=42)",
        "reg = LinearRegression().fit(X_reg, y_reg)",
        'print("Regression prediction:", reg.predict(X_reg[:3]))',
        "",
        "X_cluster, _ = make_blobs(n_samples=100, centers=3, random_state=42)",
        "kmeans = KMeans(n_clusters=3, random_state=42, n_init=10).fit(X_cluster)",
        'print("Cluster ids:", kmeans.labels_[:10])'
      ),
      codeExplanation: [
        "Lines 1-3 import synthetic dataset generators and standard models for each task.",
        "Lines 5-7 create a classification problem and train logistic regression to predict class labels.",
        "Lines 9-11 create a regression problem and train linear regression to predict numbers.",
        "Lines 13-15 create unlabeled blob data and run K-means to assign a cluster id to each point."
      ],
      viva: [
        "Classification predicts categories.",
        "Regression predicts continuous numbers.",
        "Clustering does not need labels.",
        "Task type depends mainly on the target output."
      ],
      mistakes: [
        "Using accuracy for regression problems.",
        "Treating cluster ids as true class labels without validation.",
        "Choosing the task from the algorithm name instead of the output type."
      ],
      pitfalls: [
        "Pitfall: highly overlapping classes lead to weak classification boundaries. Mitigation: improve features or use non-linear models.",
        "Pitfall: clustering always returns groups even when the data has no meaningful clusters. Mitigation: validate with silhouette score, visualization, and domain knowledge."
      ],
      revision: [
        "Category -> classification.",
        "Number -> regression.",
        "No target -> clustering.",
        "Always match metric to task type."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-2",
  number: 2,
  title: "Data Preprocessing",
  overview:
    "Good models start with clean data. This lecture focuses on missing values, scaling, and encoding because poor preprocessing causes silent but serious errors in downstream models.",
  focus: ["Practical heavy", "Frequent viva", "Pipeline thinking"],
  sections: [
    {
      title: "Handling Missing Values",
      summary:
        "Missing data is not just an empty cell; it changes what the model can and cannot learn.",
      intuition: [
        "Real datasets are rarely perfect. Some students may skip income details, some sensors may fail, and some forms may contain blanks.",
        "If we ignore missing values carelessly, the model may crash or learn misleading patterns. The right strategy depends on why the values are missing and how much data is absent."
      ],
      definitions: [
        { term: "Missing Value", meaning: "An unavailable or blank entry in a dataset, often shown as NaN, null, or empty." },
        { term: "Imputation", meaning: "Replacing missing values with estimated values such as mean, median, or mode." },
        { term: "Median", meaning: "The middle value after sorting; it is less sensitive to outliers than the mean." },
        { term: "Missingness Pattern", meaning: "The reason or mechanism behind why some values are absent." }
      ],
      theory: [
        "A simple strategy is deletion, such as dropping rows or columns with too many missing values. This is only safe when the missing portion is small and not systematic.",
        "Imputation keeps more data. Mean imputation is common for roughly symmetric numeric features, median imputation is safer with outliers, and mode imputation is useful for categorical data.",
        "A practical exam point is that missingness itself can carry information. For example, a missing medical test may indicate cost or urgency issues, so adding a missing-indicator feature can help."
      ],
      math: [
        "Mean imputation for feature x: x_missing <- (1/m) * sum x_observed.",
        "Median imputation: replace missing values with the median of observed values.",
        "If many values are missing in an important column, a model-based imputer can estimate them using other features."
      ],
      diagram: ascii(
        "Raw table",
        "Age   Salary   City",
        "21    NaN      Delhi",
        "NaN   50000    Pune",
        "",
        "After imputation",
        "21    47000    Delhi",
        "24    50000    Pune"
      ),
      example: [
        "Suppose a college dataset has missing attendance values. Dropping all such rows may remove weak students disproportionately and bias the model.",
        "Median imputation can preserve more rows while reducing the effect of outlier attendance records."
      ],
      codeTitle: "Numeric and categorical imputation with Pandas and scikit-learn",
      code: py(
        "import pandas as pd",
        "from sklearn.impute import SimpleImputer",
        "",
        "df = pd.DataFrame({",
        '    "age": [21, None, 24, 22],',
        '    "salary": [45000, 52000, None, 47000],',
        '    "city": ["Delhi", "Pune", None, "Delhi"]',
        "})",
        "",
        'num_imputer = SimpleImputer(strategy="median")',
        'cat_imputer = SimpleImputer(strategy="most_frequent")',
        "",
        'df[["age", "salary"]] = num_imputer.fit_transform(df[["age", "salary"]])',
        'df[["city"]] = cat_imputer.fit_transform(df[["city"]])',
        'print(df)'
      ),
      codeExplanation: [
        "Line 1 imports Pandas for table handling.",
        "Line 2 imports SimpleImputer, a ready-to-use missing value handler from scikit-learn.",
        "Lines 4-8 create a small dataset with missing numeric and categorical entries.",
        "Lines 10-11 build two imputers: one uses the median for numbers and the other uses the most frequent category.",
        "Line 13 fills missing age and salary values.",
        "Line 14 fills the missing city value.",
        "Line 15 prints the cleaned DataFrame."
      ],
      viva: [
        "Median imputation is safer than mean when outliers exist.",
        "Mode imputation is common for categorical data.",
        "Dropping rows is simple but may waste data.",
        "Missingness itself can sometimes be informative."
      ],
      mistakes: [
        "Filling every missing value with zero without checking meaning.",
        "Applying imputation on the full dataset before train-test split, which leaks information.",
        "Using mean imputation on highly skewed data."
      ],
      pitfalls: [
        "Pitfall: data leakage from fitting imputers on all data. Mitigation: fit the imputer only on training data and transform test data separately.",
        "Pitfall: systematic missingness can bias the model. Mitigation: analyze the cause of missing data and consider missing-indicator features."
      ],
      revision: [
        "Missing value handling is part of preprocessing.",
        "Numeric: mean or median.",
        "Categorical: mode.",
        "Fit imputers only on training data."
      ]
    },
    {
      title: "Feature Scaling",
      summary:
        "Scaling puts features on comparable numeric ranges so distance-based and gradient-based models behave properly.",
      intuition: [
        "If one feature is measured in rupees and another in meters, the rupee feature may dominate simply because its numbers are larger.",
        "Scaling does not change the meaning of a feature, but it changes the numeric range so models treat features more fairly."
      ],
      definitions: [
        { term: "Scaling", meaning: "Changing feature values to a common numeric range or distribution." },
        { term: "Standardization", meaning: "Transforming a feature to have mean 0 and standard deviation 1." },
        { term: "Normalization", meaning: "Rescaling values, often to a fixed range such as 0 to 1." },
        { term: "Distance-Based Model", meaning: "A model such as KNN or K-means that depends heavily on distances between points." }
      ],
      theory: [
        "StandardScaler computes z = (x - mu) / sigma. It is widely used when data is roughly bell-shaped and for models like logistic regression, SVM, and neural networks.",
        "MinMaxScaler maps values to a fixed interval, usually 0 to 1. It is useful when a bounded range is desired, but it is sensitive to outliers.",
        "Tree-based models usually do not require scaling because they split by thresholds rather than distance."
      ],
      math: [
        "Standardization: z = (x - mu) / sigma.",
        "Min-max scaling: x_scaled = (x - x_min) / (x_max - x_min).",
        "Scaling should be learned on training data and applied to test data using the same parameters."
      ],
      diagram: ascii(
        "Before scaling",
        "Age:    18 22 24 30",
        "Salary: 20000 40000 70000 90000",
        "",
        "After standardization",
        "Age:    -1.2 -0.4 0.0 1.6",
        "Salary: -1.1 -0.5 0.4 1.2"
      ),
      example: [
        "In KNN, a salary feature with large numbers can dominate a smaller age feature if scaling is skipped.",
        "In gradient descent based models, scaling often makes training faster and more stable."
      ],
      codeTitle: "Standardization and min-max scaling",
      code: py(
        "import pandas as pd",
        "from sklearn.preprocessing import StandardScaler, MinMaxScaler",
        "",
        "df = pd.DataFrame({",
        '    "age": [18, 22, 24, 30],',
        '    "salary": [20000, 40000, 70000, 90000]',
        "})",
        "",
        "standard_scaled = StandardScaler().fit_transform(df)",
        "minmax_scaled = MinMaxScaler().fit_transform(df)",
        "",
        'print("Original data:\\n", df)',
        'print("\\nStandardized:\\n", standard_scaled)',
        'print("\\nMinMax scaled:\\n", minmax_scaled)'
      ),
      codeExplanation: [
        "Lines 1-2 import Pandas and the two most common scaling tools.",
        "Lines 4-7 create a simple two-feature dataset.",
        "Line 9 standardizes each feature using its mean and standard deviation.",
        "Line 10 rescales each feature into the 0 to 1 interval.",
        "Lines 12-14 print the original and transformed versions so the difference is easy to see."
      ],
      viva: [
        "Scaling matters for KNN, K-means, SVM, logistic regression, and neural networks.",
        "Scaling is usually not essential for decision trees.",
        "StandardScaler uses mean and standard deviation.",
        "MinMaxScaler is sensitive to outliers."
      ],
      mistakes: [
        "Scaling the target variable without a reason in basic tasks.",
        "Fitting scalers before train-test split.",
        "Thinking scaling always improves tree models."
      ],
      pitfalls: [
        "Pitfall: outliers stretch min-max scaling. Mitigation: remove outliers, clip values, or use robust scaling.",
        "Pitfall: different data sources may drift over time. Mitigation: monitor feature distributions and retrain scaling statistics when needed."
      ],
      revision: [
        "Scaling makes features comparable.",
        "StandardScaler = mean 0, std 1.",
        "MinMaxScaler = bounded range.",
        "Learn scaling only from training data."
      ]
    },
    {
      title: "Data Encoding Methods",
      summary:
        "Encoding converts categorical text values into numbers that ML models can process without inventing fake numeric meaning.",
      intuition: [
        "Models cannot directly understand values like red, blue, or Delhi. We must convert categories into numeric form.",
        "The main caution is this: the encoding method should not accidentally tell the model that one category is larger or smaller than another unless that order is real."
      ],
      definitions: [
        { term: "Categorical Variable", meaning: "A feature whose values are category names rather than continuous numbers." },
        { term: "One-Hot Encoding", meaning: "Creating one binary column per category to avoid false ordering." },
        { term: "Ordinal Encoding", meaning: "Assigning numeric ranks to categories that have a real order." },
        { term: "Label Encoding", meaning: "Assigning each category an integer code, often used for target labels." }
      ],
      theory: [
        "One-hot encoding is preferred for nominal categories such as city or color because it avoids artificial order. The tradeoff is more columns.",
        "Ordinal encoding is correct only when categories truly have an order, such as low, medium, high.",
        "Label encoding is fine for class labels in many classifiers, but using it on unordered input features can mislead the model into thinking category 2 is bigger than category 1."
      ],
      math: [
        "One-hot example for City in {Delhi, Pune, Jaipur}: Delhi -> [1, 0, 0], Pune -> [0, 1, 0], Jaipur -> [0, 0, 1].",
        "Ordinal encoding example: low -> 0, medium -> 1, high -> 2.",
        "The key question is whether the numbers carry order meaning or only identity."
      ],
      diagram: ascii(
        "Original feature: Color",
        "Red",
        "Blue",
        "Green",
        "",
        "One-hot encoded",
        "is_red  is_blue  is_green",
        "1       0        0",
        "0       1        0",
        "0       0        1"
      ),
      example: [
        "A shirt size feature with values S, M, L can use ordinal encoding because the categories have a meaningful order.",
        "A city feature should usually use one-hot encoding because Delhi is not naturally greater than Pune."
      ],
      codeTitle: "One-hot, ordinal, and label encoding",
      code: py(
        "import pandas as pd",
        "from sklearn.preprocessing import OneHotEncoder, OrdinalEncoder, LabelEncoder",
        "",
        "df = pd.DataFrame({",
        '    "city": ["Delhi", "Pune", "Delhi", "Jaipur"],',
        '    "size": ["S", "M", "L", "M"],',
        '    "target": ["pass", "fail", "pass", "fail"]',
        "})",
        "",
        "city_encoder = OneHotEncoder(sparse_output=False)",
        'city_matrix = city_encoder.fit_transform(df[["city"]])',
        "",
        "size_encoder = OrdinalEncoder(categories=[[\"S\", \"M\", \"L\"]])",
        'size_codes = size_encoder.fit_transform(df[["size"]])',
        "",
        "label_encoder = LabelEncoder()",
        'target_codes = label_encoder.fit_transform(df["target"])',
        "",
        'print("One-hot city:\\n", city_matrix)',
        'print("Ordinal size:\\n", size_codes.ravel())',
        'print("Label encoded target:\\n", target_codes)'
      ),
      codeExplanation: [
        "Lines 1-2 import Pandas and three encoding utilities.",
        "Lines 4-8 build a dataset with a nominal feature, an ordered feature, and a target label.",
        "Lines 10-11 one-hot encode the city feature because cities have no natural ranking.",
        "Lines 13-14 ordinally encode shirt size because S, M, and L do have an order.",
        "Lines 16-17 label encode the target classes pass and fail.",
        "Lines 19-21 print the transformed outputs so the role of each encoder becomes clear."
      ],
      viva: [
        "Use one-hot encoding for nominal categories.",
        "Use ordinal encoding only when order is real.",
        "Label encoding is common for target labels.",
        "Wrong encoding can inject fake meaning into the data."
      ],
      mistakes: [
        "Applying label encoding to city or color features without checking order.",
        "Forgetting that one-hot encoding increases dimensionality.",
        "Mixing training and test categories incorrectly."
      ],
      pitfalls: [
        "Pitfall: unseen categories at test time can crash basic encoders. Mitigation: configure encoders to ignore unknown categories when appropriate.",
        "Pitfall: too many one-hot columns can create sparse high-dimensional data. Mitigation: group rare categories, use hashing, or use embedding-based methods in advanced pipelines."
      ],
      revision: [
        "Nominal -> one-hot.",
        "Ordered -> ordinal.",
        "Targets -> label encoding often acceptable.",
        "Do not create fake numeric meaning."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-3",
  number: 3,
  title: "Supervised Learning: Linear Regression",
  overview:
    "Linear regression is one of the most important exam models because it is simple enough to derive mathematically and practical enough to implement in many domains.",
  focus: ["Formula heavy", "Derivation friendly", "Core regression model"],
  sections: [
    {
      title: "Linear Regression Assumptions",
      summary:
        "The model is simple, but its interpretation depends on several assumptions about the relationship between inputs and output.",
      intuition: [
        "Linear regression works best when the target changes roughly like a straight-line combination of the input features.",
        "The model does not require each feature by itself to look like a straight line in isolation forever, but it does assume the overall relationship can be captured linearly in the chosen feature space."
      ],
      definitions: [
        { term: "Linearity", meaning: "The expected output changes as a linear combination of features and coefficients." },
        { term: "Residual", meaning: "The error term y - y_hat, showing how far the prediction is from the actual value." },
        { term: "Homoscedasticity", meaning: "Residual spread stays roughly constant across prediction levels." },
        { term: "Multicollinearity", meaning: "Two or more input features are highly correlated with each other." }
      ],
      theory: [
        "Common assumptions are linearity, independent errors, constant error variance, low multicollinearity, and roughly normal residuals for inference-related tasks.",
        "If assumptions break badly, coefficient interpretation becomes unstable and predictions may degrade. In practice, ML pipelines care most about predictive performance, but in exams you should still state the assumptions clearly."
      ],
      math: [
        "Model form: y = beta_0 + beta_1 x_1 + ... + beta_p x_p + e.",
        "Residual: e_i = y_i - y_hat_i.",
        "Ordinary least squares estimates parameters by minimizing sum e_i^2."
      ],
      diagram: ascii(
        "Observed points",
        "x -> o  o   o   o o",
        "Best fit line -> ---------",
        "Residual = vertical distance from a point to the line"
      ),
      example: [
        "Predicting house price from area may roughly satisfy linearity over a moderate range, but luxury houses may violate the assumption because the relationship becomes curved or segmented.",
        "If two features such as monthly income and yearly income are both included, multicollinearity can make coefficient estimates unstable."
      ],
      codeTitle: "Fit a regression line and inspect residual behavior",
      code: py(
        "import numpy as np",
        "from sklearn.linear_model import LinearRegression",
        "",
        "X = np.array([[1], [2], [3], [4], [5], [6]])",
        "y = np.array([2.1, 4.2, 6.0, 8.2, 10.1, 12.2])",
        "",
        "model = LinearRegression()",
        "model.fit(X, y)",
        "preds = model.predict(X)",
        "residuals = y - preds",
        "",
        'print("Slope:", model.coef_[0])',
        'print("Intercept:", model.intercept_)',
        'print("Residuals:", residuals.round(3))',
        'print("Residual mean:", residuals.mean().round(6))'
      ),
      codeExplanation: [
        "Lines 1-2 import NumPy and linear regression.",
        "Lines 4-5 define a nearly linear dataset.",
        "Lines 7-9 train the model and compute predictions.",
        "Line 10 calculates residuals, which are crucial for assumption checking.",
        "Lines 12-15 print the fitted slope, intercept, residual values, and average residual. A good linear fit often has residuals centered around zero."
      ],
      viva: [
        "Linear regression assumes a linear relationship in feature space.",
        "Residuals help diagnose model fit.",
        "Homoscedasticity means constant variance of residuals.",
        "Multicollinearity harms coefficient stability."
      ],
      mistakes: [
        "Thinking a high R-squared automatically proves assumptions are satisfied.",
        "Ignoring residual plots when the line looks good visually.",
        "Confusing residuals with coefficients."
      ],
      pitfalls: [
        "Pitfall: correlated predictors inflate coefficient variance. Mitigation: remove redundant features or use regularization.",
        "Pitfall: non-constant variance makes uncertainty estimates unreliable. Mitigation: transform the target or use robust models."
      ],
      revision: [
        "Know the five common assumptions.",
        "Residual analysis is central.",
        "OLS minimizes squared residuals.",
        "Good fit does not guarantee valid assumptions."
      ]
    },
    {
      title: "Linear Regression Model Formulation",
      summary:
        "The model predicts a number by combining features with learned weights and an intercept.",
      intuition: [
        "Every feature contributes some amount to the prediction. The coefficient tells how strongly that feature pushes the result up or down when other features stay fixed.",
        "The intercept is the baseline value when all feature values are zero."
      ],
      definitions: [
        { term: "Coefficient", meaning: "A learned weight that measures how much a feature influences the prediction." },
        { term: "Intercept", meaning: "The constant term added to the model output." },
        { term: "Prediction", meaning: "The output y_hat produced by the model for a given input." },
        { term: "Least Squares", meaning: "A method that chooses parameters by minimizing squared prediction errors." }
      ],
      theory: [
        "For one feature, the model is y_hat = beta_0 + beta_1 x. For many features, y_hat = beta_0 + beta_1 x_1 + ... + beta_p x_p.",
        "The squared loss punishes large errors more strongly than small errors, which is why outliers can strongly affect the fitted line.",
        "Linear regression can be solved analytically with the normal equation or numerically with optimization algorithms."
      ],
      math: [
        "Matrix form: y_hat = X beta.",
        "OLS objective: J(beta) = (1/n) * sum (y_i - y_hat_i)^2.",
        "Normal equation: beta_hat = (X^T X)^(-1) X^T y, if X^T X is invertible."
      ],
      diagram: ascii(
        "y_hat = beta_0 + beta_1 x_1 + beta_2 x_2",
        "baseline  + contribution from x_1 + contribution from x_2"
      ),
      example: [
        "For salary prediction, if beta_1 for years of experience is 5000, then each additional year adds about 5000 units to the predicted salary, assuming other features remain fixed.",
        "This interpretation is one reason linear regression is popular in explainable modeling."
      ],
      codeTitle: "Normal equation and scikit-learn on the same dataset",
      code: py(
        "import numpy as np",
        "from sklearn.linear_model import LinearRegression",
        "",
        "X = np.array([[1], [2], [3], [4], [5]], dtype=float)",
        "y = np.array([3, 5, 7, 9, 11], dtype=float)",
        "",
        "X_design = np.c_[np.ones(len(X)), X]",
        "beta = np.linalg.inv(X_design.T @ X_design) @ X_design.T @ y",
        'print("Normal equation coefficients:", beta)',
        "",
        "model = LinearRegression()",
        "model.fit(X, y)",
        'print("scikit-learn intercept:", model.intercept_)',
        'print("scikit-learn slope:", model.coef_[0])',
        'print("Prediction for x=6:", model.predict([[6]])[0])'
      ),
      codeExplanation: [
        "Lines 1-2 import NumPy and scikit-learn's LinearRegression.",
        "Lines 4-5 create a dataset that perfectly follows y = 2x + 1.",
        "Line 7 adds a column of ones so the intercept can be learned in matrix form.",
        "Line 8 applies the normal equation to compute the parameter vector beta directly.",
        "Lines 10-14 fit the same data with scikit-learn and verify that both approaches produce the same slope and intercept."
      ],
      viva: [
        "Linear regression predicts continuous values.",
        "Coefficients capture feature influence.",
        "The intercept is the baseline value.",
        "OLS minimizes squared error."
      ],
      mistakes: [
        "Forgetting the intercept term in the mathematical form.",
        "Confusing model parameters with input features.",
        "Writing the normal equation without the transpose terms."
      ],
      pitfalls: [
        "Pitfall: X^T X may be singular under multicollinearity. Mitigation: remove redundant features or use ridge regression.",
        "Pitfall: coefficient interpretation changes if features are transformed or highly dependent. Mitigation: explain coefficients in the final feature space only."
      ],
      revision: [
        "y_hat = beta_0 + sum beta_j x_j.",
        "Loss is squared error.",
        "Normal equation gives closed-form solution.",
        "Coefficients are interpretable."
      ]
    },
    {
      title: "Limitations of Linear Regression",
      summary:
        "Linear regression is elegant but can fail badly when real data is non-linear, noisy, or dominated by outliers.",
      intuition: [
        "A straight line cannot fit every pattern. If the true relationship bends, saturates, or changes across ranges, linear regression may underfit.",
        "Because it minimizes squared errors, a few very extreme points can pull the fitted line in the wrong direction."
      ],
      definitions: [
        { term: "Underfitting", meaning: "When a model is too simple to capture the true pattern in the data." },
        { term: "Outlier", meaning: "A point far away from the typical data pattern." },
        { term: "Non-linear Relationship", meaning: "A pattern where the target does not change as a straight-line function of inputs." },
        { term: "Extrapolation", meaning: "Predicting far outside the range of the training data." }
      ],
      theory: [
        "Linear regression struggles when the mapping is curved or piecewise. Feature engineering such as polynomial terms can help, but the core straight-line model alone is limited.",
        "Outliers matter because squared loss grows rapidly with error size. Extrapolation is also dangerous because the line may continue unrealistically beyond observed data."
      ],
      math: [
        "Squared error heavily penalizes outliers because (large error)^2 grows quickly.",
        "If the true function is y = x^2, a linear model y_hat = a + bx is structurally mismatched and will underfit."
      ],
      diagram: ascii(
        "True pattern:     U-shaped curve",
        "Linear model fit: straight line",
        "Mismatch -> high bias"
      ),
      example: [
        "Electricity consumption versus temperature is often U-shaped because both very hot and very cold weather increase usage. A single straight line misses this pattern.",
        "A single luxury house with an extremely high price can distort a housing regression line."
      ],
      codeTitle: "Linear regression underfitting a curved relationship",
      code: py(
        "import numpy as np",
        "from sklearn.linear_model import LinearRegression",
        "from sklearn.preprocessing import PolynomialFeatures",
        "",
        "X = np.array([[1], [2], [3], [4], [5], [6]], dtype=float)",
        "y = np.array([1, 4, 9, 16, 25, 36], dtype=float)",
        "",
        "linear_model = LinearRegression().fit(X, y)",
        'print("Linear prediction for x=6:", linear_model.predict([[6]])[0])',
        "",
        "poly = PolynomialFeatures(degree=2, include_bias=False)",
        "X_poly = poly.fit_transform(X)",
        "poly_model = LinearRegression().fit(X_poly, y)",
        'print("Polynomial prediction for x=6:", poly_model.predict(poly.transform([[6]]))[0])'
      ),
      codeExplanation: [
        "Lines 1-3 import NumPy, linear regression, and polynomial feature creation.",
        "Lines 5-6 define a quadratic relationship where y = x^2.",
        "Lines 8-9 fit a plain linear model, which is too simple for this pattern.",
        "Lines 11-13 create squared features and fit another linear model on the transformed space.",
        "Line 14 shows that polynomial features allow the model to match the curved relationship much better."
      ],
      viva: [
        "Linear regression is sensitive to outliers.",
        "It underfits non-linear patterns.",
        "It is risky for extrapolation.",
        "Polynomial features can extend the model but also increase complexity."
      ],
      mistakes: [
        "Using linear regression just because the target is numeric, without checking the pattern.",
        "Ignoring outliers when interpreting coefficients.",
        "Extrapolating far beyond training data."
      ],
      pitfalls: [
        "Pitfall: adding many polynomial terms may overfit. Mitigation: validate with cross-validation and regularization.",
        "Pitfall: hidden interactions between features remain uncaptured. Mitigation: engineer interaction terms or try more flexible models."
      ],
      revision: [
        "Main limits: non-linearity, outliers, extrapolation.",
        "Squared loss magnifies extreme errors.",
        "Numeric target does not automatically mean linear regression is suitable.",
        "Always inspect residuals and pattern shape."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-4",
  number: 4,
  title: "Supervised Learning: Logistic Regression",
  overview:
    "Logistic regression is the standard baseline for binary classification. It is mathematically elegant, exam friendly, and still highly useful in real applications.",
  focus: ["Classification core", "Sigmoid math", "Viva favorite"],
  sections: [
    {
      title: "Logistic Regression Model Formulation",
      summary:
        "Logistic regression models the probability of a class, not a raw continuous value.",
      intuition: [
        "In binary classification, the output should stay between 0 and 1 because it represents probability. A plain straight line can go below 0 or above 1, so we pass the linear score through a squashing function.",
        "The model first computes a weighted sum of features, then turns that score into a probability that the sample belongs to class 1."
      ],
      definitions: [
        { term: "Probability", meaning: "A value between 0 and 1 representing how likely an event is." },
        { term: "Logit", meaning: "The linear score before the sigmoid function is applied." },
        { term: "Decision Threshold", meaning: "A cutoff such as 0.5 used to convert probability into a class label." },
        { term: "Binary Classification", meaning: "A problem with two possible classes such as yes/no or spam/not spam." }
      ],
      theory: [
        "Logistic regression models P(y = 1 | x) using the sigmoid of a linear combination of inputs. This makes the output interpretable as probability under the model assumptions.",
        "Although the name contains regression, the method is mainly used for classification because the target is categorical."
      ],
      math: [
        "Linear score: z = beta_0 + beta_1 x_1 + ... + beta_p x_p.",
        "Probability: p = 1 / (1 + e^(-z)).",
        "Class prediction: y_hat = 1 if p >= threshold, else 0."
      ],
      diagram: ascii(
        "[Features] -> [Linear score z] -> [Sigmoid] -> [Probability p] -> [Class label]"
      ),
      example: [
        "For an exam pass prediction problem, a student with high attendance and many study hours should receive a larger positive score z, which leads to a larger pass probability.",
        "The threshold can be changed. In medical diagnosis, a lower threshold may be chosen to catch more risky cases."
      ],
      codeTitle: "Binary classification with logistic regression",
      code: py(
        "import pandas as pd",
        "from sklearn.linear_model import LogisticRegression",
        "",
        "df = pd.DataFrame({",
        '    "hours": [1, 2, 3, 4, 5, 6, 7, 8],',
        '    "attendance": [40, 45, 55, 60, 70, 78, 85, 90],',
        '    "pass": [0, 0, 0, 0, 1, 1, 1, 1]',
        "})",
        "",
        'X = df[["hours", "attendance"]]',
        'y = df["pass"]',
        "",
        "model = LogisticRegression()",
        "model.fit(X, y)",
        "prob = model.predict_proba([[5, 72]])[0, 1]",
        'print("Pass probability:", round(prob, 4))',
        'print("Predicted class:", int(prob >= 0.5))'
      ),
      codeExplanation: [
        "Lines 1-2 import Pandas and logistic regression.",
        "Lines 4-8 create a small pass/fail dataset with two input features.",
        "Lines 10-11 separate features from the target label.",
        "Lines 13-14 train the logistic model.",
        "Line 15 asks for the probability that a student with 5 study hours and 72 attendance will pass.",
        "Line 16 prints that probability, and line 17 converts it into a class using the 0.5 threshold."
      ],
      viva: [
        "Logistic regression outputs probability and then class label.",
        "It is widely used for binary classification.",
        "The model uses a sigmoid on a linear score.",
        "Threshold selection affects the final class decision."
      ],
      mistakes: [
        "Thinking logistic regression predicts unrestricted numeric values like linear regression.",
        "Ignoring `predict_proba` and using only hard class outputs when probability is important.",
        "Calling it a regression model in the practical sense without explaining its classification role."
      ],
      pitfalls: [
        "Pitfall: default threshold 0.5 may not match business cost. Mitigation: tune threshold using precision-recall or ROC analysis.",
        "Pitfall: class imbalance can bias predictions toward the majority class. Mitigation: use class weights, resampling, and proper metrics."
      ],
      revision: [
        "z is linear, p is sigmoid(z).",
        "Logistic regression is for classification.",
        "Output is probability in [0, 1].",
        "Threshold turns probability into class."
      ]
    },
    {
      title: "Sigmoid Function",
      summary:
        "The sigmoid converts any real-valued score into a smooth probability-like value between 0 and 1.",
      intuition: [
        "A model score can be any number from negative infinity to positive infinity. The sigmoid bends that number into a bounded S-shaped curve.",
        "Large positive scores become probabilities near 1, large negative scores become probabilities near 0, and score 0 maps exactly to 0.5."
      ],
      definitions: [
        { term: "Sigmoid", meaning: "An S-shaped function that maps any real number into the interval 0 to 1." },
        { term: "Saturation", meaning: "A region where the function changes very slowly because values are already near 0 or 1." },
        { term: "Odds", meaning: "The ratio p / (1 - p), showing how much more likely an event is than its opposite." },
        { term: "Log-Odds", meaning: "The logarithm of the odds, which logistic regression models linearly." }
      ],
      theory: [
        "The sigmoid is differentiable, which makes it suitable for optimization. Its derivative is sigma(z) * (1 - sigma(z)).",
        "The function is symmetric around z = 0 in the sense that sigma(0) = 0.5. This makes zero score the neutral decision point."
      ],
      math: [
        "sigma(z) = 1 / (1 + e^(-z)).",
        "sigma'(z) = sigma(z) * (1 - sigma(z)).",
        "log(p / (1 - p)) = beta_0 + beta_1 x_1 + ... + beta_p x_p."
      ],
      diagram: ascii(
        "Probability",
        "1.0 |            ______",
        "0.5 |----______/      ",
        "0.0 |___",
        "      negative 0 positive score z"
      ),
      example: [
        "If z = 0, the model is undecided and returns probability 0.5. If z = 3, the probability is very high. If z = -3, the probability is very low.",
        "This smooth transition is one reason logistic regression is easier to interpret than many black-box classifiers."
      ],
      codeTitle: "Computing sigmoid values with NumPy",
      code: py(
        "import numpy as np",
        "",
        "def sigmoid(z):",
        "    return 1 / (1 + np.exp(-z))",
        "",
        "scores = np.array([-4, -1, 0, 1, 4], dtype=float)",
        "probabilities = sigmoid(scores)",
        "",
        'print("Scores:", scores)',
        'print("Probabilities:", probabilities.round(4))'
      ),
      codeExplanation: [
        "Line 1 imports NumPy for vectorized numeric computation.",
        "Lines 3-4 define the sigmoid function exactly as the mathematical formula.",
        "Line 6 creates a few example scores from very negative to very positive.",
        "Line 7 converts those scores into probabilities.",
        "Lines 9-10 print both arrays so the S-shaped mapping becomes easy to observe."
      ],
      viva: [
        "Sigmoid maps any real number to 0 to 1.",
        "sigma(0) = 0.5.",
        "Very large positive z gives probability near 1.",
        "Very large negative z gives probability near 0."
      ],
      mistakes: [
        "Writing the sigmoid formula incorrectly without the negative sign in the exponent.",
        "Confusing the sigmoid output with the raw linear score.",
        "Assuming the output is always exactly 0 or 1."
      ],
      pitfalls: [
        "Pitfall: extreme scores can cause numerical overflow in naive implementations. Mitigation: use stable library functions when needed.",
        "Pitfall: saturated probabilities lead to small gradients in deep models. Mitigation: use activation choices carefully in neural networks."
      ],
      revision: [
        "Memorize the sigmoid formula.",
        "Range is 0 to 1.",
        "Score 0 maps to 0.5.",
        "Logistic regression models log-odds linearly."
      ]
    },
    {
      title: "Logistic Regression Assumptions",
      summary:
        "The model is robust and useful, but it still rests on assumptions that matter for interpretation and stable training.",
      intuition: [
        "Logistic regression does not require the features themselves to be normally distributed, but it expects a sensible linear relationship between the features and the log-odds of the target.",
        "If the decision boundary is highly curved or if the features are strongly redundant, the model may struggle."
      ],
      definitions: [
        { term: "Log-Odds Linearity", meaning: "The assumption that the log-odds change linearly with the input features." },
        { term: "Independent Observations", meaning: "Each row should represent an observation that does not directly duplicate or depend on another row." },
        { term: "Class Imbalance", meaning: "One class appears far more often than the other." },
        { term: "Separation", meaning: "A case where classes are so cleanly divided that coefficient estimates can become unstable." }
      ],
      theory: [
        "Main assumptions include independent observations, limited multicollinearity, linearity in the log-odds, and enough sample size. Perfect separation can make coefficients blow up in classical estimation.",
        "In practical ML, predictive accuracy may still be fine even if assumptions are imperfect, but coefficient interpretation becomes less trustworthy."
      ],
      math: [
        "log(p / (1 - p)) = beta_0 + beta_1 x_1 + ... + beta_p x_p.",
        "The linearity assumption applies to log-odds, not directly to probability.",
        "High correlation between predictors increases coefficient variance."
      ],
      diagram: ascii(
        "Feature x -> linear score z -> sigmoid -> probability p",
        "Assumption lives here: x should relate linearly to z or log-odds"
      ),
      example: [
        "If study hours and revision hours are nearly duplicates, their coefficients may become unstable due to multicollinearity.",
        "If the true boundary is ring-shaped, logistic regression without engineered features may fail because the boundary is not linearly separable."
      ],
      codeTitle: "Quick checks for correlation and class balance",
      code: py(
        "import pandas as pd",
        "from sklearn.datasets import make_classification",
        "",
        "X, y = make_classification(",
        "    n_samples=200, n_features=4, n_informative=2, n_redundant=1, random_state=42",
        ")",
        "df = pd.DataFrame(X, columns=[\"f1\", \"f2\", \"f3\", \"f4\"])",
        'print("Feature correlation:\\n", df.corr().round(2))',
        'print("\\nClass balance:\\n", pd.Series(y).value_counts())'
      ),
      codeExplanation: [
        "Lines 1-2 import Pandas and a synthetic classification dataset generator.",
        "Lines 4-6 create data with informative and redundant features so correlation patterns can appear.",
        "Line 7 stores the features in a DataFrame with readable names.",
        "Line 8 prints the feature correlation matrix to help detect multicollinearity.",
        "Line 9 prints class counts so you can see whether the classes are balanced."
      ],
      viva: [
        "Linearity is assumed in the log-odds, not directly in raw probability.",
        "Observations should be independent.",
        "Multicollinearity harms coefficient stability.",
        "Class imbalance affects decision behavior and metrics."
      ],
      mistakes: [
        "Claiming logistic regression needs normally distributed features.",
        "Forgetting that assumption checking differs from linear regression.",
        "Using accuracy alone on imbalanced data."
      ],
      pitfalls: [
        "Pitfall: correlated predictors make coefficients unstable. Mitigation: drop redundant features or use regularized logistic regression.",
        "Pitfall: rare positive class can lead to misleading threshold behavior. Mitigation: tune threshold and monitor recall, precision, and ROC-AUC."
      ],
      revision: [
        "Linearity in log-odds.",
        "Independent rows.",
        "Low multicollinearity preferred.",
        "Handle imbalance carefully."
      ]
    },
    {
      title: "Limitations of Logistic Regression",
      summary:
        "Logistic regression is strong as a baseline, but it is still a linear classifier in feature space.",
      intuition: [
        "If class separation is curved, twisted, or depends on complex feature interactions, logistic regression may miss the pattern.",
        "It is simple and fast, but that simplicity becomes a limitation when the data structure is highly non-linear."
      ],
      definitions: [
        { term: "Linear Decision Boundary", meaning: "A straight line, plane, or hyperplane separating classes." },
        { term: "Underfitting", meaning: "Failure to capture the true decision pattern because the model is too simple." },
        { term: "Imbalanced Data", meaning: "A dataset in which one class is much rarer than the other." },
        { term: "Feature Interaction", meaning: "A situation where the effect of one feature depends on another feature." }
      ],
      theory: [
        "Logistic regression cannot naturally learn non-linear boundaries unless we manually create transformed features. It can also be sensitive to irrelevant features and class imbalance.",
        "Interpretability is its strength, but when raw accuracy on complex patterns matters more than interpretability, more flexible classifiers may perform better."
      ],
      math: [
        "Without feature transformation, the boundary is beta_0 + beta_1 x_1 + ... + beta_p x_p = 0.",
        "A linear boundary cannot represent many curved class shapes in the original feature space."
      ],
      diagram: ascii(
        "Curved true boundary:  ()",
        "Logistic boundary:     -----",
        "Mismatch -> misclassification"
      ),
      example: [
        "The two-moons dataset is a classic case. The classes form two curved shapes, so a straight linear boundary performs poorly.",
        "Fraud detection data is often highly imbalanced, making plain logistic regression mislead if threshold and metrics are not handled carefully."
      ],
      codeTitle: "Logistic regression on a non-linear dataset",
      code: py(
        "from sklearn.datasets import make_moons",
        "from sklearn.linear_model import LogisticRegression",
        "from sklearn.metrics import accuracy_score",
        "from sklearn.model_selection import train_test_split",
        "",
        "X, y = make_moons(n_samples=400, noise=0.2, random_state=42)",
        "X_train, X_test, y_train, y_test = train_test_split(",
        "    X, y, test_size=0.25, random_state=42",
        ")",
        "",
        "model = LogisticRegression()",
        "model.fit(X_train, y_train)",
        "preds = model.predict(X_test)",
        'print("Accuracy on non-linear data:", accuracy_score(y_test, preds))'
      ),
      codeExplanation: [
        "Lines 1-4 import a non-linear toy dataset, the model, a metric, and a train-test splitter.",
        "Lines 6-8 create curved two-moons data and divide it into train and test sets.",
        "Lines 10-12 train logistic regression and make test predictions.",
        "Line 13 prints accuracy, which is often noticeably limited because the dataset is not linearly separable."
      ],
      viva: [
        "Logistic regression learns a linear boundary in feature space.",
        "It may underfit non-linear patterns.",
        "It is sensitive to imbalance and poor feature engineering.",
        "Its strengths are simplicity, speed, and interpretability."
      ],
      mistakes: [
        "Using logistic regression blindly on complex non-linear data.",
        "Treating a good accuracy score as proof that the probability estimates are well calibrated.",
        "Ignoring threshold tuning in imbalanced classification."
      ],
      pitfalls: [
        "Pitfall: poor features make the boundary too weak. Mitigation: create interaction or polynomial terms, or choose a more flexible model.",
        "Pitfall: probabilities may be poorly calibrated under shift. Mitigation: recalibrate with Platt scaling or isotonic methods when needed."
      ],
      revision: [
        "Main limit: linear boundary.",
        "Needs good features.",
        "Watch class imbalance.",
        "Excellent baseline, not universal winner."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-5",
  number: 5,
  title: "Machine Learning Model Evaluation",
  overview:
    "A model is only as good as the way we evaluate it. This lecture covers the essential metrics and concepts used to judge classification and regression systems properly.",
  focus: ["Metrics", "Bias-variance", "Cross-validation"],
  sections: [
    {
      title: "Classification Metrics: Confusion Matrix, Precision, Recall, F1 Score",
      summary:
        "Accuracy alone can hide major errors, especially on imbalanced datasets.",
      intuition: [
        "Imagine a disease detector that predicts every patient as healthy. If the disease is rare, accuracy may look high even though the model is useless.",
        "That is why we break outcomes into true positives, false positives, true negatives, and false negatives."
      ],
      definitions: [
        { term: "Confusion Matrix", meaning: "A table showing how many predictions fall into each actual-versus-predicted category." },
        { term: "Precision", meaning: "Out of predicted positives, how many were actually positive." },
        { term: "Recall", meaning: "Out of actual positives, how many were correctly found." },
        { term: "F1 Score", meaning: "The harmonic mean of precision and recall." }
      ],
      theory: [
        "Precision matters when false positives are costly, such as spam filters that must avoid blocking important mail. Recall matters when false negatives are costly, such as disease screening.",
        "F1 score balances precision and recall into a single number. It is especially useful when both false positives and false negatives matter."
      ],
      math: [
        "Precision = TP / (TP + FP).",
        "Recall = TP / (TP + FN).",
        "F1 = 2 * (Precision * Recall) / (Precision + Recall)."
      ],
      diagram: ascii(
        "                Predicted +   Predicted -",
        "Actual +            TP            FN",
        "Actual -            FP            TN"
      ),
      example: [
        "In fraud detection, missing a fraud case is dangerous, so recall is usually important. In an auto-lock system, too many false alarms can frustrate users, so precision matters too.",
        "In viva, always connect the metric to business cost."
      ],
      codeTitle: "Computing core classification metrics",
      code: py(
        "from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score",
        "",
        "y_true = [1, 0, 1, 1, 0, 1, 0, 0]",
        "y_pred = [1, 0, 1, 0, 0, 1, 1, 0]",
        "",
        "cm = confusion_matrix(y_true, y_pred)",
        "precision = precision_score(y_true, y_pred)",
        "recall = recall_score(y_true, y_pred)",
        "f1 = f1_score(y_true, y_pred)",
        "",
        'print("Confusion matrix:\\n", cm)',
        'print("Precision:", round(precision, 4))',
        'print("Recall:", round(recall, 4))',
        'print("F1 score:", round(f1, 4))'
      ),
      codeExplanation: [
        "Line 1 imports the most common classification metrics.",
        "Lines 3-4 define actual labels and predicted labels.",
        "Lines 6-9 compute the confusion matrix, precision, recall, and F1 score.",
        "Lines 11-14 print the results in an exam-friendly way."
      ],
      viva: [
        "Precision penalizes false positives.",
        "Recall penalizes false negatives.",
        "F1 combines precision and recall.",
        "Accuracy alone is weak on imbalanced data."
      ],
      mistakes: [
        "Interchanging precision and recall definitions.",
        "Using F1 without understanding the cost tradeoff.",
        "Ignoring the confusion matrix and reporting only one metric."
      ],
      pitfalls: [
        "Pitfall: threshold choice changes precision and recall. Mitigation: tune threshold using validation curves.",
        "Pitfall: macro and micro averaging differ in multi-class settings. Mitigation: state clearly which averaging method you use."
      ],
      revision: [
        "Know TP, FP, TN, FN.",
        "Precision -> predicted positives correctness.",
        "Recall -> actual positives coverage.",
        "F1 balances both."
      ]
    },
    {
      title: "Regression Metrics: MAE, MSE, RMSE, R-Squared, Adjusted R-Squared",
      summary:
        "Regression metrics tell us how far numeric predictions are from true values and how much variance is explained.",
      intuition: [
        "If a house price model predicts 48 lakhs instead of 50 lakhs, the error is 2 lakhs. Regression metrics summarize such errors across all samples.",
        "Some metrics punish large mistakes more strongly than others. That choice matters."
      ],
      definitions: [
        { term: "MAE", meaning: "Mean Absolute Error, the average of absolute prediction errors." },
        { term: "MSE", meaning: "Mean Squared Error, the average of squared prediction errors." },
        { term: "RMSE", meaning: "Root Mean Squared Error, the square root of MSE, expressed in the original target units." },
        { term: "R-Squared", meaning: "The proportion of target variance explained by the model relative to a mean baseline." }
      ],
      theory: [
        "MAE is easy to interpret and less sensitive to outliers than MSE. MSE and RMSE heavily punish large errors, so they highlight occasional big misses.",
        "R-squared measures relative explanatory power, but a high value does not guarantee good generalization. Adjusted R-squared penalizes unnecessary extra features."
      ],
      math: [
        "MAE = (1/n) * sum |y_i - y_hat_i|.",
        "MSE = (1/n) * sum (y_i - y_hat_i)^2, RMSE = sqrt(MSE).",
        "R^2 = 1 - (sum (y_i - y_hat_i)^2 / sum (y_i - y_bar)^2).",
        "Adjusted R^2 = 1 - (1 - R^2) * (n - 1) / (n - p - 1)."
      ],
      diagram: ascii(
        "Actual value  -> 50",
        "Predicted     -> 48",
        "Absolute error -> 2",
        "Squared error  -> 4"
      ),
      example: [
        "If outliers are important and large misses must be punished strongly, RMSE is often preferred. If interpretability of average error is more important, MAE is simpler.",
        "Adjusted R-squared is useful when comparing models with different numbers of features."
      ],
      codeTitle: "Computing core regression metrics",
      code: py(
        "from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score",
        "import numpy as np",
        "",
        "y_true = np.array([100, 120, 130, 150, 170])",
        "y_pred = np.array([98, 125, 128, 149, 172])",
        "",
        "mae = mean_absolute_error(y_true, y_pred)",
        "mse = mean_squared_error(y_true, y_pred)",
        "rmse = np.sqrt(mse)",
        "r2 = r2_score(y_true, y_pred)",
        "",
        'print("MAE:", round(mae, 4))',
        'print("MSE:", round(mse, 4))',
        'print("RMSE:", round(rmse, 4))',
        'print("R-squared:", round(r2, 4))'
      ),
      codeExplanation: [
        "Lines 1-2 import regression metrics and NumPy.",
        "Lines 4-5 define actual and predicted target values.",
        "Lines 7-10 compute MAE, MSE, RMSE, and R-squared.",
        "Lines 12-15 print all four values so their different meanings can be compared."
      ],
      viva: [
        "MAE uses absolute errors.",
        "MSE squares errors, so large errors matter more.",
        "RMSE is in the original target unit.",
        "Adjusted R-squared penalizes extra predictors."
      ],
      mistakes: [
        "Saying R-squared is an error metric. It is an explained-variance style metric.",
        "Comparing RMSE across targets with very different scales without normalization.",
        "Assuming a higher R-squared always means a better real-world model."
      ],
      pitfalls: [
        "Pitfall: outliers dominate MSE and RMSE. Mitigation: inspect error distribution and report MAE too.",
        "Pitfall: R-squared can be poor for non-linear structure or constrained targets. Mitigation: combine it with residual analysis and domain metrics."
      ],
      revision: [
        "MAE is robust and interpretable.",
        "MSE and RMSE punish large errors more.",
        "R-squared compares with mean baseline.",
        "Adjusted R-squared helps when feature counts differ."
      ]
    },
    {
      title: "Bias and Variance in ML",
      summary:
        "Bias and variance explain why a model can fail either by being too simple or too unstable.",
      intuition: [
        "Bias is the error from overly simple assumptions. Variance is the error from being too sensitive to the training data.",
        "A straight line forced onto a curved pattern has high bias. A highly flexible model that memorizes noise has high variance."
      ],
      definitions: [
        { term: "Bias", meaning: "Systematic error caused by overly simple modeling assumptions." },
        { term: "Variance", meaning: "Error caused by a model changing too much when the training data changes slightly." },
        { term: "Underfitting", meaning: "High bias: the model misses real structure." },
        { term: "Overfitting", meaning: "High variance: the model learns noise as if it were signal." }
      ],
      theory: [
        "A model with high bias usually performs poorly on both training and test data. A model with high variance performs very well on training data but poorly on unseen data.",
        "Model selection is largely about controlling this tradeoff using complexity choice, regularization, data size, and validation."
      ],
      math: [
        "Conceptually, prediction error can be decomposed into bias^2 + variance + irreducible noise.",
        "Irreducible noise is the part no model can remove because the data itself is noisy or incomplete."
      ],
      diagram: ascii(
        "High bias     -> simple model -> misses pattern",
        "High variance -> complex model -> chases noise"
      ),
      example: [
        "A degree-1 polynomial on a U-shaped pattern has high bias. A degree-15 polynomial on a tiny noisy dataset may fit every point and show high variance.",
        "Exam answers become strong when you describe both train and test behavior."
      ],
      codeTitle: "Train and test error for different model complexities",
      code: py(
        "import numpy as np",
        "from sklearn.model_selection import train_test_split",
        "from sklearn.pipeline import make_pipeline",
        "from sklearn.preprocessing import PolynomialFeatures",
        "from sklearn.linear_model import LinearRegression",
        "from sklearn.metrics import mean_squared_error",
        "",
        "X = np.linspace(-3, 3, 80).reshape(-1, 1)",
        "y = X.ravel() ** 2 + np.random.RandomState(42).normal(0, 1.2, size=80)",
        "X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=42)",
        "",
        "for degree in [1, 2, 10]:",
        "    model = make_pipeline(PolynomialFeatures(degree), LinearRegression())",
        "    model.fit(X_train, y_train)",
        "    train_mse = mean_squared_error(y_train, model.predict(X_train))",
        "    test_mse = mean_squared_error(y_test, model.predict(X_test))",
        '    print(f"Degree {degree}: train={train_mse:.2f}, test={test_mse:.2f}")'
      ),
      codeExplanation: [
        "Lines 1-6 import tools for generating polynomial models and measuring error.",
        "Lines 8-10 create a noisy quadratic dataset and split it into train and test parts.",
        "Lines 12-16 loop over model complexities. Degree 1 is simple, degree 2 is suitable, and degree 10 is highly flexible.",
        "Line 17 prints train and test MSE so you can see the signature of underfitting and overfitting."
      ],
      viva: [
        "High bias means underfitting.",
        "High variance means overfitting.",
        "A good model balances both.",
        "Train-test behavior reveals bias and variance patterns."
      ],
      mistakes: [
        "Thinking bias and variance are independent issues. They trade off against each other.",
        "Looking only at training accuracy.",
        "Calling all complex models overfitted without checking validation performance."
      ],
      pitfalls: [
        "Pitfall: small datasets make variance explode. Mitigation: collect more data or regularize more strongly.",
        "Pitfall: overly simple baselines can hide useful structure. Mitigation: compare multiple complexity levels systematically."
      ],
      revision: [
        "High bias -> simple -> underfit.",
        "High variance -> unstable -> overfit.",
        "Use train and test metrics together.",
        "Noise cannot be fully eliminated."
      ]
    },
    {
      title: "Bias-Variance Tradeoff",
      summary:
        "The best model is usually not the simplest or the most complex, but the one that balances bias and variance on unseen data.",
      intuition: [
        "Making a model more flexible often reduces bias but increases variance. Making it simpler does the opposite.",
        "The sweet spot is where validation or test error is smallest, not where training error is smallest."
      ],
      definitions: [
        { term: "Tradeoff", meaning: "A situation where improving one property usually worsens another." },
        { term: "Model Complexity", meaning: "How flexible the model is in fitting patterns." },
        { term: "Validation Set", meaning: "A held-out dataset used to tune modeling choices." },
        { term: "Generalization", meaning: "Performance on unseen data rather than memorized training data." }
      ],
      theory: [
        "As complexity increases, training error often decreases monotonically. Test error usually falls first, then rises after overfitting begins.",
        "Practical tools to manage this tradeoff include cross-validation, regularization, early stopping, pruning, and larger datasets."
      ],
      math: [
        "Generalization error is minimized near the balance point between bias and variance.",
        "There is no universal formula for the ideal complexity; it must be estimated from data."
      ],
      diagram: ascii(
        "Error",
        "^",
        "| test error   \\__/ ",
        "| train error    \\___",
        "+----------------------> model complexity"
      ),
      example: [
        "A shallow tree may miss real decision structure, while a very deep tree memorizes training noise. A medium-depth tree often generalizes best.",
        "This is why exam answers should mention validation-based model selection."
      ],
      codeTitle: "Tracking train and test error across polynomial degrees",
      code: py(
        "import numpy as np",
        "from sklearn.model_selection import train_test_split",
        "from sklearn.pipeline import make_pipeline",
        "from sklearn.preprocessing import PolynomialFeatures",
        "from sklearn.linear_model import LinearRegression",
        "from sklearn.metrics import mean_squared_error",
        "",
        "X = np.linspace(-2.5, 2.5, 70).reshape(-1, 1)",
        "y = X.ravel() ** 3 - X.ravel() + np.random.RandomState(7).normal(0, 1.0, size=70)",
        "X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=7)",
        "",
        "for degree in [1, 2, 3, 8]:",
        "    model = make_pipeline(PolynomialFeatures(degree), LinearRegression())",
        "    model.fit(X_train, y_train)",
        '    print("Degree", degree, "train MSE", round(mean_squared_error(y_train, model.predict(X_train)), 2),',
        '          "test MSE", round(mean_squared_error(y_test, model.predict(X_test)), 2))'
      ),
      codeExplanation: [
        "Lines 1-6 import the tools needed for a complexity sweep.",
        "Lines 8-10 create a noisy cubic dataset and split it into train and test portions.",
        "Lines 12-16 fit polynomial models of increasing complexity and print train and test error together.",
        "The degree where test MSE is lowest is the best bias-variance compromise among the tried options."
      ],
      viva: [
        "Training error usually decreases with model complexity.",
        "Test error often has a U-shape with complexity.",
        "The goal is minimum generalization error.",
        "Validation data helps locate the sweet spot."
      ],
      mistakes: [
        "Picking the model with the lowest training error.",
        "Assuming more features always help.",
        "Confusing bias-variance tradeoff with only linear regression."
      ],
      pitfalls: [
        "Pitfall: tuning on the test set leaks information. Mitigation: use a separate validation strategy such as cross-validation.",
        "Pitfall: searching too many complex models on tiny data leads to optimistic selection. Mitigation: use nested validation or keep the search disciplined."
      ],
      revision: [
        "Complexity up -> bias down, variance up.",
        "Choose by validation, not training error.",
        "Test error often U-shaped.",
        "Regularization helps control variance."
      ]
    },
    {
      title: "Cross-Validation",
      summary:
        "Cross-validation gives a more reliable estimate of model performance by rotating which samples are used for training and validation.",
      intuition: [
        "A single train-test split can be lucky or unlucky. Cross-validation reduces that randomness by evaluating the model multiple times on different folds of the data.",
        "It is especially useful when datasets are small and every sample matters."
      ],
      definitions: [
        { term: "Fold", meaning: "One partition of the dataset used in cross-validation." },
        { term: "K-Fold CV", meaning: "A method that splits data into k parts and rotates the validation fold." },
        { term: "Stratified CV", meaning: "A cross-validation method that preserves class proportions in each fold." },
        { term: "Validation Score", meaning: "The model performance measured on data not used for training in that iteration." }
      ],
      theory: [
        "In k-fold cross-validation, the dataset is split into k parts. The model trains on k - 1 parts and validates on the remaining part, repeating until every fold has served as validation once.",
        "Stratified k-fold is preferred for classification so each fold reflects the class balance of the full dataset."
      ],
      math: [
        "CV estimate = (1/k) * sum score_j over all folds j.",
        "Lower variance of the estimate is one reason CV is preferred over a single split on small data."
      ],
      diagram: ascii(
        "Fold 1: [V][T][T][T][T]",
        "Fold 2: [T][V][T][T][T]",
        "Fold 3: [T][T][V][T][T]",
        "Average the validation scores"
      ),
      example: [
        "When comparing logistic regression and decision trees on only 200 samples, one split may favor one model by chance. Cross-validation gives a fairer comparison.",
        "In viva, say that CV helps estimate generalization more robustly."
      ],
      codeTitle: "Five-fold cross-validation with stratification",
      code: py(
        "from sklearn.datasets import load_iris",
        "from sklearn.linear_model import LogisticRegression",
        "from sklearn.model_selection import StratifiedKFold, cross_val_score",
        "",
        "iris = load_iris()",
        "model = LogisticRegression(max_iter=1000)",
        "cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)",
        "scores = cross_val_score(model, iris.data, iris.target, cv=cv, scoring=\"accuracy\")",
        "",
        'print("Fold scores:", scores.round(4))',
        'print("Mean CV accuracy:", round(scores.mean(), 4))'
      ),
      codeExplanation: [
        "Lines 1-3 import a dataset, a classifier, and cross-validation tools.",
        "Line 5 loads the Iris data.",
        "Line 6 creates the logistic regression model.",
        "Line 7 defines a 5-fold stratified split so class balance is preserved in each fold.",
        "Line 8 evaluates the model across all folds and returns one accuracy score per fold.",
        "Lines 10-11 print the individual fold scores and the average score."
      ],
      viva: [
        "Cross-validation reduces dependence on a single split.",
        "K-fold rotates the validation fold.",
        "Stratified K-fold is preferred for classification.",
        "Average fold score estimates generalization."
      ],
      mistakes: [
        "Using the test set inside model selection.",
        "Forgetting stratification on imbalanced classification.",
        "Reporting only the mean without looking at fold variability."
      ],
      pitfalls: [
        "Pitfall: preprocessing before cross-validation causes leakage. Mitigation: place preprocessing inside a pipeline and cross-validate the full pipeline.",
        "Pitfall: time-series data breaks random-fold assumptions. Mitigation: use time-aware validation such as rolling splits."
      ],
      revision: [
        "K folds, rotate validation.",
        "Average the scores.",
        "Use stratified folds for classification.",
        "Avoid leakage by using pipelines."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-6",
  number: 6,
  title: "Decision Trees",
  overview:
    "Decision trees are intuitive, visual, and heavily tested in exams because they connect simple rule-based thinking with data-driven learning.",
  focus: ["Interpretable model", "Tree splits", "Classification + regression"],
  sections: [
    {
      title: "Introduction to Decision Trees",
      summary:
        "A decision tree learns a sequence of if-else style splits from data.",
      intuition: [
        "A decision tree behaves like a flowchart. At each node, it asks a question such as 'is attendance <= 70?' and follows a branch based on the answer.",
        "The final leaf node gives the predicted class or value. This makes trees easy to explain to non-technical people."
      ],
      definitions: [
        { term: "Node", meaning: "A point in the tree where a split decision is made." },
        { term: "Root Node", meaning: "The first and topmost node that sees all training examples." },
        { term: "Leaf Node", meaning: "An end node that outputs the final prediction." },
        { term: "Split", meaning: "A rule that divides data into smaller subsets." }
      ],
      theory: [
        "Training a decision tree means choosing the best feature and threshold at each node so the resulting child groups are purer than the parent group.",
        "For classification, the tree aims to create leaves dominated by a single class. For regression, it groups similar target values."
      ],
      math: [
        "At each node, choose the split that most improves purity or reduces error.",
        "The path from root to leaf represents a learned rule set."
      ],
      diagram: ascii(
        "           [Attendance <= 70?]",
        "             /             \\",
        "          Yes               No",
        "         /                   \\",
        "   [Study hours <= 3?]     Pass",
        "      /         \\",
        "    Fail        Pass"
      ),
      example: [
        "A placement prediction tree may first split on aptitude score, then on communication score, and finally on project experience.",
        "This feels natural because the model directly produces human-readable decision rules."
      ],
      codeTitle: "Training and printing a decision tree classifier",
      code: py(
        "from sklearn.datasets import load_iris",
        "from sklearn.tree import DecisionTreeClassifier, export_text",
        "",
        "iris = load_iris()",
        "model = DecisionTreeClassifier(max_depth=3, random_state=42)",
        "model.fit(iris.data, iris.target)",
        "",
        "tree_rules = export_text(model, feature_names=list(iris.feature_names))",
        'print("Decision tree rules:\\n")',
        "print(tree_rules)",
        'print("Prediction for first sample:", model.predict([iris.data[0]])[0])'
      ),
      codeExplanation: [
        "Lines 1-2 import the Iris dataset, a tree classifier, and a helper that prints rules as text.",
        "Line 4 loads the dataset.",
        "Lines 5-6 create and train a decision tree with depth limited to 3 so the rule set stays readable.",
        "Line 8 converts the trained tree into a text flowchart.",
        "Lines 9-11 print the learned rules and a sample prediction."
      ],
      viva: [
        "Decision trees are flowchart-like models.",
        "Root node is the starting split.",
        "Leaf node stores the final prediction.",
        "Trees are easy to interpret."
      ],
      mistakes: [
        "Thinking trees need feature scaling in the same way as KNN or SVM.",
        "Growing the tree without any stopping control and then trusting it blindly.",
        "Confusing a node split criterion with final accuracy."
      ],
      pitfalls: [
        "Pitfall: deep trees memorize noise. Mitigation: use max depth, minimum samples per leaf, or pruning.",
        "Pitfall: small data changes can produce a different tree. Mitigation: use ensembles like random forests when stability matters."
      ],
      revision: [
        "Tree = sequence of learned if-else splits.",
        "Root at top, leaves at bottom.",
        "Very interpretable.",
        "Prone to overfitting if too deep."
      ]
    },
    {
      title: "Impurity Measures: Information Gain",
      summary:
        "A good split makes child nodes purer than the parent node.",
      intuition: [
        "If a node contains mixed classes, it is impure. A useful question is one that separates the classes well, reducing uncertainty after the split.",
        "Information gain measures how much uncertainty is removed by a split."
      ],
      definitions: [
        { term: "Impurity", meaning: "How mixed the classes are inside a node." },
        { term: "Entropy", meaning: "A measure of disorder or uncertainty in class distribution." },
        { term: "Information Gain", meaning: "The reduction in entropy caused by a split." },
        { term: "Weighted Average", meaning: "An average where larger child nodes contribute more." }
      ],
      theory: [
        "If a node already contains mostly one class, its entropy is low. If classes are evenly mixed, entropy is high.",
        "A split is preferred when the weighted entropy of the children is much lower than the entropy of the parent."
      ],
      math: [
        "Entropy(S) = - sum p_i * log2(p_i).",
        "Information Gain = Entropy(parent) - weighted entropy(children).",
        "Higher information gain means a better split."
      ],
      diagram: ascii(
        "Parent node: 50% class A, 50% class B -> high entropy",
        "After good split:",
        "Child 1: 90% class A, 10% class B",
        "Child 2: 10% class A, 90% class B",
        "Entropy drops -> information gain rises"
      ),
      example: [
        "In a loan approval dataset, splitting on credit score may separate safe and risky applicants better than splitting on customer ID, so credit score gives higher information gain.",
        "This is why trees try many candidate splits and choose the best one."
      ],
      codeTitle: "Computing entropy and information gain manually",
      code: py(
        "import numpy as np",
        "",
        "def entropy(labels):",
        "    values, counts = np.unique(labels, return_counts=True)",
        "    probs = counts / counts.sum()",
        "    return -np.sum(probs * np.log2(probs))",
        "",
        "parent = np.array([1, 1, 1, 0, 0, 0])",
        "left_child = np.array([1, 1, 1])",
        "right_child = np.array([0, 0, 0])",
        "",
        "parent_entropy = entropy(parent)",
        "child_entropy = (len(left_child) / len(parent)) * entropy(left_child) + (len(right_child) / len(parent)) * entropy(right_child)",
        "information_gain = parent_entropy - child_entropy",
        "",
        'print("Parent entropy:", round(parent_entropy, 4))',
        'print("Child entropy:", round(child_entropy, 4))',
        'print("Information gain:", round(information_gain, 4))'
      ),
      codeExplanation: [
        "Line 1 imports NumPy for array handling.",
        "Lines 3-6 define an entropy function from the class probabilities.",
        "Lines 8-10 define a parent node and two perfectly pure child nodes.",
        "Lines 12-14 compute the parent entropy, weighted child entropy, and resulting information gain.",
        "Lines 16-18 print the values so you can see that a perfectly separating split gives high information gain."
      ],
      viva: [
        "Entropy measures impurity.",
        "Information gain is entropy reduction.",
        "Better splits have larger information gain.",
        "Pure nodes have low entropy."
      ],
      mistakes: [
        "Writing entropy without the negative sign.",
        "Forgetting to weight child entropies by child size.",
        "Assuming every split with many children is automatically better."
      ],
      pitfalls: [
        "Pitfall: features with many unique values can appear deceptively strong. Mitigation: use gain ratio or control split structure.",
        "Pitfall: tiny child nodes may look pure by chance. Mitigation: require minimum samples per split or leaf."
      ],
      revision: [
        "Entropy high -> mixed classes.",
        "Entropy low -> pure classes.",
        "Information gain = parent entropy - child entropy.",
        "Choose split with highest gain."
      ]
    },
    {
      title: "Advantages vs Disadvantages of Decision Trees",
      summary:
        "Decision trees are easy to understand but easy to overfit if not controlled.",
      intuition: [
        "Trees are attractive because they mimic human question-answer reasoning. But that same flexibility lets them carve the training data too closely.",
        "So the main exam story is balanced: explainability is high, stability can be low."
      ],
      definitions: [
        { term: "Interpretability", meaning: "How easily a human can understand why the model made a prediction." },
        { term: "Overfitting", meaning: "Learning training noise instead of general patterns." },
        { term: "Non-parametric", meaning: "A model that does not assume a fixed equation form such as a straight line." },
        { term: "Pruning", meaning: "Removing or limiting branches to reduce overfitting." }
      ],
      theory: [
        "Advantages: trees handle non-linear boundaries, mixed data types, missing rule intuition, and do not require feature scaling. They are also easy to visualize.",
        "Disadvantages: they can overfit, become unstable under small data changes, and often underperform ensembles such as random forests and gradient boosting."
      ],
      math: [
        "Tree complexity grows with depth and branch count.",
        "Controlling max depth, min samples split, and min samples leaf is a practical way to regularize the model."
      ],
      diagram: ascii(
        "Shallow tree -> simpler -> higher bias",
        "Deep tree    -> more flexible -> higher variance"
      ),
      example: [
        "A bank may like trees because auditors can read the approval rules. But if the tree is too deep, it may learn accidental patterns unique to one batch of data.",
        "That is why practical pipelines often prefer tree ensembles for final deployment."
      ],
      codeTitle: "Comparing a shallow tree and an overgrown tree",
      code: py(
        "from sklearn.datasets import make_classification",
        "from sklearn.model_selection import train_test_split",
        "from sklearn.tree import DecisionTreeClassifier",
        "",
        "X, y = make_classification(n_samples=500, n_features=8, n_informative=4, flip_y=0.08, random_state=42)",
        "X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=42)",
        "",
        "shallow_tree = DecisionTreeClassifier(max_depth=3, random_state=42).fit(X_train, y_train)",
        "deep_tree = DecisionTreeClassifier(random_state=42).fit(X_train, y_train)",
        "",
        'print("Shallow train/test:", round(shallow_tree.score(X_train, y_train), 3), round(shallow_tree.score(X_test, y_test), 3))',
        'print("Deep train/test:", round(deep_tree.score(X_train, y_train), 3), round(deep_tree.score(X_test, y_test), 3))'
      ),
      codeExplanation: [
        "Lines 1-3 import a synthetic dataset, train-test splitter, and tree classifier.",
        "Lines 5-6 create noisy classification data and split it.",
        "Lines 8-9 fit a shallow tree and a fully grown tree.",
        "Lines 11-12 compare train and test accuracy. The deep tree often shows near-perfect train score but worse test score, which is a classic overfitting sign."
      ],
      viva: [
        "Advantages: interpretable, handles non-linearity, no scaling needed.",
        "Disadvantages: unstable, can overfit, weaker alone than ensembles.",
        "Pruning controls complexity.",
        "Trees are non-parametric."
      ],
      mistakes: [
        "Saying decision trees are always the best interpretable model without considering instability.",
        "Ignoring the difference between train and test performance.",
        "Assuming more depth always means a better model."
      ],
      pitfalls: [
        "Pitfall: deep trees memorize rare noise patterns. Mitigation: prune or use ensemble methods.",
        "Pitfall: class imbalance can produce biased leaf predictions. Mitigation: use balanced class weights or stratified sampling."
      ],
      revision: [
        "Pros: simple, readable, flexible.",
        "Cons: unstable, overfits, weaker generalization alone.",
        "Control depth and leaf size.",
        "Great teaching model, not always best final model."
      ]
    },
    {
      title: "Regression Trees",
      summary:
        "A regression tree predicts numbers by averaging targets inside leaf nodes.",
      intuition: [
        "Instead of predicting a class, each leaf stores a numeric value, often the average of training targets that reached that leaf.",
        "This creates a piecewise constant prediction surface: one range of inputs gets one value, another range gets another value."
      ],
      definitions: [
        { term: "Regression Tree", meaning: "A decision tree used for continuous target prediction." },
        { term: "Leaf Value", meaning: "The numeric prediction stored at the leaf." },
        { term: "Piecewise Constant", meaning: "A function made of flat regions with sudden jumps." },
        { term: "Variance Reduction", meaning: "A split criterion that prefers child nodes with lower target variability." }
      ],
      theory: [
        "Regression trees split the data to reduce error within each child node, often by minimizing squared loss or target variance.",
        "They are strong at handling non-linear relationships and interactions, but like classification trees, they can become overly complex."
      ],
      math: [
        "A leaf prediction is often mean(y in leaf).",
        "A common split objective is minimizing the sum of squared errors within child nodes."
      ],
      diagram: ascii(
        "Input range 1 -> leaf predicts 20",
        "Input range 2 -> leaf predicts 35",
        "Input range 3 -> leaf predicts 47",
        "Result: step-like numeric function"
      ),
      example: [
        "A house price regression tree may first split by city, then by area range, and finally by distance from city center, storing an average price at each final leaf.",
        "This makes regression trees naturally good at segmented markets."
      ],
      codeTitle: "House-like price prediction with a regression tree",
      code: py(
        "import numpy as np",
        "from sklearn.tree import DecisionTreeRegressor",
        "",
        "X = np.array([[600], [800], [1000], [1200], [1500], [1800]])",
        "y = np.array([30, 38, 45, 52, 68, 80])",
        "",
        "model = DecisionTreeRegressor(max_depth=3, random_state=42)",
        "model.fit(X, y)",
        "preds = model.predict([[1100], [1700]])",
        'print("Predicted prices:", preds)'
      ),
      codeExplanation: [
        "Lines 1-2 import NumPy and a decision tree regressor.",
        "Lines 4-5 define a simple area-to-price dataset.",
        "Lines 7-8 train the regression tree with limited depth.",
        "Line 9 predicts prices for two unseen house sizes.",
        "Line 10 prints the numeric outputs stored by the learned leaf structure."
      ],
      viva: [
        "Regression trees predict continuous values.",
        "Leaf output is often the mean target value in that leaf.",
        "They create piecewise constant predictions.",
        "They also can overfit if too deep."
      ],
      mistakes: [
        "Treating regression trees as if they must produce smooth straight lines.",
        "Ignoring that step-like predictions can be unrealistic in some domains.",
        "Using only training error to judge tree depth."
      ],
      pitfalls: [
        "Pitfall: regression trees can be noisy at leaf boundaries. Mitigation: prune the tree or use ensembles like random forests.",
        "Pitfall: extrapolation outside training range is poor. Mitigation: avoid trusting tree predictions far beyond seen data."
      ],
      revision: [
        "Regression tree -> numeric target.",
        "Leaf stores average-like value.",
        "Prediction surface is step-like.",
        "Great for non-linear segmented behavior."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-7",
  number: 7,
  title: "Introduction to Neural Networks",
  overview:
    "This lecture introduces neural network thinking from the smallest unit, the perceptron, up to weight updates through backpropagation.",
  focus: ["Perceptron basics", "Network intuition", "Backprop core"],
  sections: [
    {
      title: "Single Cell Perceptron",
      summary:
        "A perceptron is the simplest neural unit: weighted inputs, one bias, and one output decision.",
      intuition: [
        "A perceptron acts like a tiny decision maker. Each input casts a weighted vote, the votes are added, bias shifts the decision boundary, and an activation decides the output.",
        "It is similar to logistic regression in spirit, but it is often taught as the neuron-level starting point for neural networks."
      ],
      definitions: [
        { term: "Neuron", meaning: "A small computational unit that combines inputs and produces an output." },
        { term: "Weight", meaning: "A learned coefficient showing how strongly an input influences the neuron." },
        { term: "Bias", meaning: "A learnable constant that shifts the activation threshold." },
        { term: "Activation", meaning: "A rule or function applied after combining weighted inputs." }
      ],
      theory: [
        "The perceptron computes z = w_1 x_1 + w_2 x_2 + ... + b. A step activation then outputs 1 if z is positive and 0 otherwise.",
        "It can solve linearly separable problems such as AND or OR, but it cannot solve XOR with a single cell."
      ],
      math: [
        "z = w^T x + b.",
        "Output = 1 if z >= 0 else 0.",
        "A perceptron creates a linear decision boundary."
      ],
      diagram: ascii(
        "x1 --(w1)--\\",
        "x2 --(w2)---) sum + bias -> activation -> output",
        "x3 --(w3)--/"
      ),
      example: [
        "For an AND gate, the perceptron should output 1 only when both binary inputs are 1.",
        "This makes logic gates a classic beginner example."
      ],
      codeTitle: "Perceptron for a simple AND gate",
      code: py(
        "import numpy as np",
        "",
        "def perceptron(x, weights, bias):",
        "    z = np.dot(x, weights) + bias",
        "    return 1 if z >= 0 else 0",
        "",
        "weights = np.array([1.0, 1.0])",
        "bias = -1.5",
        "",
        "for x in [np.array([0, 0]), np.array([0, 1]), np.array([1, 0]), np.array([1, 1])]:",
        '    print(x, "->", perceptron(x, weights, bias))'
      ),
      codeExplanation: [
        "Line 1 imports NumPy for vector math.",
        "Lines 3-5 define the perceptron: weighted sum plus bias, followed by a step decision.",
        "Lines 7-8 choose weights and bias that implement the AND rule.",
        "Lines 10-11 test all four binary input pairs and print the resulting output."
      ],
      viva: [
        "A perceptron computes weighted sum plus bias.",
        "Single perceptron handles linearly separable problems.",
        "Bias shifts the threshold.",
        "XOR cannot be solved by one perceptron alone."
      ],
      mistakes: [
        "Forgetting the role of bias.",
        "Assuming one neuron can solve every boolean function.",
        "Confusing activation output with raw weighted sum."
      ],
      pitfalls: [
        "Pitfall: single perceptron has limited expressive power. Mitigation: stack neurons into multiple layers.",
        "Pitfall: hard step activation is not friendly to gradient-based learning. Mitigation: use differentiable activations in trainable networks."
      ],
      revision: [
        "Perceptron = weighted sum + bias + activation.",
        "Good for linearly separable tasks.",
        "Bias moves the decision boundary.",
        "Single cell is a building block, not the full story."
      ]
    },
    {
      title: "Single Layer Perceptron",
      summary:
        "A single-layer perceptron uses one trainable linear layer to map inputs to outputs.",
      intuition: [
        "Instead of hard-coding weights for logic gates, we can learn them from data. The model still has only one trainable layer, so it remains simple.",
        "In practice, this behaves like a linear classifier over input features."
      ],
      definitions: [
        { term: "Single Layer", meaning: "A network with one trainable layer from inputs directly to outputs." },
        { term: "Epoch", meaning: "One full pass through the training dataset." },
        { term: "Loss Function", meaning: "A number that tells the model how wrong its predictions are." },
        { term: "Optimizer", meaning: "A method that updates weights to reduce the loss." }
      ],
      theory: [
        "A single-layer perceptron can solve many linear classification problems and is often trained using gradient-based optimization with differentiable losses.",
        "It is still limited by linear separability, but it introduces the training concepts used in larger neural networks."
      ],
      math: [
        "For multi-class tasks, logits = XW + b.",
        "Prediction usually uses softmax or argmax over logits.",
        "Training minimizes a loss such as cross-entropy."
      ],
      diagram: ascii(
        "Input vector -> Linear layer -> logits -> class prediction"
      ),
      example: [
        "A single-layer perceptron can classify flowers from sepal and petal measurements when the classes are reasonably separable in feature space.",
        "It is a good baseline before using deeper architectures."
      ],
      codeTitle: "Single-layer perceptron in PyTorch",
      code: py(
        "import torch",
        "import torch.nn as nn",
        "from sklearn.datasets import load_iris",
        "",
        "iris = load_iris()",
        "X = torch.tensor(iris.data, dtype=torch.float32)",
        "y = torch.tensor(iris.target, dtype=torch.long)",
        "",
        "model = nn.Linear(4, 3)",
        "loss_fn = nn.CrossEntropyLoss()",
        "optimizer = torch.optim.SGD(model.parameters(), lr=0.05)",
        "",
        "for _ in range(150):",
        "    optimizer.zero_grad()",
        "    loss = loss_fn(model(X), y)",
        "    loss.backward()",
        "    optimizer.step()",
        "",
        "preds = model(X).argmax(dim=1)",
        'print("Training accuracy:", (preds == y).float().mean().item())'
      ),
      codeExplanation: [
        "Lines 1-3 import PyTorch and the Iris dataset.",
        "Lines 5-7 load the data and convert it into tensors.",
        "Line 9 creates a single linear layer from four inputs to three output classes.",
        "Lines 10-11 define the loss function and optimizer.",
        "Lines 13-16 run the training loop using gradient descent.",
        "Lines 18-19 compute predicted classes and measure training accuracy."
      ],
      viva: [
        "Single-layer perceptron has one trainable linear layer.",
        "It is a linear model in feature space.",
        "Cross-entropy is common for classification.",
        "SGD updates weights iteratively."
      ],
      mistakes: [
        "Calling it deep learning just because it uses PyTorch. Depth matters.",
        "Expecting it to solve XOR-like patterns naturally.",
        "Forgetting that logits are not yet probabilities."
      ],
      pitfalls: [
        "Pitfall: training on unscaled features can slow convergence. Mitigation: normalize or standardize inputs when appropriate.",
        "Pitfall: too large learning rate can cause unstable updates. Mitigation: tune the optimizer step size."
      ],
      revision: [
        "One trainable layer only.",
        "Learns weights from data.",
        "Still linear.",
        "Bridge from perceptron idea to neural training."
      ]
    },
    {
      title: "Backpropagation",
      summary:
        "Backpropagation is the algorithm that tells each weight how it should change to reduce loss.",
      intuition: [
        "After the model makes a prediction, we compute how wrong it was. Backpropagation traces that error backward through the network so every weight receives blame or credit.",
        "The chain rule from calculus is the engine behind this process."
      ],
      definitions: [
        { term: "Gradient", meaning: "The direction and rate at which loss changes with respect to a parameter." },
        { term: "Chain Rule", meaning: "A calculus rule for differentiating nested functions." },
        { term: "Forward Pass", meaning: "Computing outputs from inputs using current weights." },
        { term: "Backward Pass", meaning: "Computing gradients of the loss with respect to each parameter." }
      ],
      theory: [
        "Training alternates between a forward pass, where predictions and loss are computed, and a backward pass, where gradients are calculated. The optimizer then updates the weights.",
        "Without backpropagation, training deep networks would be impractically slow because each weight would need manual differentiation."
      ],
      math: [
        "Forward: z = Wx + b, a = g(z), loss = L(y, y_hat).",
        "Backward: compute dL/dW using chain rule, often through intermediate gradients like dL/da and da/dz.",
        "Update: W <- W - eta * dL/dW."
      ],
      diagram: ascii(
        "Forward pass:  Input -> Layer -> Output -> Loss",
        "Backward pass: Loss -> gradients -> update weights backward"
      ),
      example: [
        "If a model predicts 0.2 for the true class when it should be much higher, backpropagation computes how each earlier weight contributed to that mistake and nudges it accordingly.",
        "This is why deep models can improve layer by layer instead of guessing blindly."
      ],
      codeTitle: "Watching gradients during backpropagation",
      code: py(
        "import torch",
        "import torch.nn as nn",
        "",
        "X = torch.tensor([[0.0, 0.0], [0.0, 1.0], [1.0, 0.0], [1.0, 1.0]])",
        "y = torch.tensor([[0.0], [1.0], [1.0], [1.0]])",
        "",
        "model = nn.Sequential(nn.Linear(2, 1), nn.Sigmoid())",
        "loss_fn = nn.BCELoss()",
        "optimizer = torch.optim.SGD(model.parameters(), lr=0.5)",
        "",
        "optimizer.zero_grad()",
        "preds = model(X)",
        "loss = loss_fn(preds, y)",
        "loss.backward()",
        "",
        "for name, param in model.named_parameters():",
        '    print(name, "gradient:\\n", param.grad)',
        "",
        "optimizer.step()",
        'print("Loss:", loss.item())'
      ),
      codeExplanation: [
        "Lines 1-2 import PyTorch and its neural network module.",
        "Lines 4-5 define OR-gate style inputs and binary targets.",
        "Lines 7-9 build a tiny network, choose binary cross-entropy loss, and select SGD as optimizer.",
        "Lines 11-14 run the forward pass, compute the loss, and call `backward()` to calculate gradients automatically.",
        "Lines 16-17 print parameter gradients so you can literally see the backward pass output.",
        "Line 19 updates the parameters once, and line 20 prints the loss."
      ],
      viva: [
        "Backpropagation uses the chain rule.",
        "Forward pass computes prediction and loss.",
        "Backward pass computes gradients.",
        "Optimizer uses gradients to update weights."
      ],
      mistakes: [
        "Thinking backpropagation itself updates the weights. It computes gradients; the optimizer applies updates.",
        "Forgetting to clear old gradients before the next training step.",
        "Confusing gradients with loss values."
      ],
      pitfalls: [
        "Pitfall: vanishing or exploding gradients in deeper networks. Mitigation: better activations, normalization, residual paths, and initialization.",
        "Pitfall: wrong loss-activation pairing causes unstable training. Mitigation: match output layer and loss carefully."
      ],
      revision: [
        "Forward -> loss -> backward -> update.",
        "Backprop relies on chain rule.",
        "Gradients tell parameters how to move.",
        "Optimizer performs the actual parameter step."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-8",
  number: 8,
  title: "Types of Neural Networks",
  overview:
    "This lecture moves from the basic perceptron into practical neural architectures and activation functions, ending with recurrent models for sequence data.",
  focus: ["MLP", "Activations", "RNN sequence modeling"],
  sections: [
    {
      title: "Multi Layer Perceptron (MLP)",
      summary:
        "An MLP stacks linear layers and non-linear activations to learn more complex patterns than a single-layer model.",
      intuition: [
        "A single linear layer can only draw one straight decision boundary. By adding hidden layers and activations, the model can bend and combine boundaries into richer shapes.",
        "The hidden layers learn intermediate representations rather than making the final decision directly from raw inputs."
      ],
      definitions: [
        { term: "Hidden Layer", meaning: "A trainable layer between input and output that learns intermediate features." },
        { term: "Non-linearity", meaning: "A transformation that allows the network to model more than straight-line relationships." },
        { term: "MLP", meaning: "A feedforward neural network made of fully connected layers." },
        { term: "Feedforward", meaning: "Information moves from input to output without cycles." }
      ],
      theory: [
        "An MLP alternates linear transforms and activation functions. Without activation functions, multiple stacked linear layers would collapse into one linear layer and gain nothing.",
        "MLPs work well on tabular data and small structured problems, but they are not always the best choice for sequences, images, or graphs."
      ],
      math: [
        "h_1 = g(W_1 x + b_1), h_2 = g(W_2 h_1 + b_2), y_hat = W_3 h_2 + b_3.",
        "The activation g creates the non-linearity that gives MLPs their expressive power."
      ],
      diagram: ascii(
        "Input -> Hidden layer 1 -> Hidden layer 2 -> Output",
        "x     ->      h1       ->      h2       -> y_hat"
      ),
      example: [
        "An MLP can predict customer churn from several numeric and categorical features after proper encoding.",
        "It is often the first deep learning model students train on tabular data."
      ],
      codeTitle: "MLP classifier in PyTorch",
      code: py(
        "import torch",
        "import torch.nn as nn",
        "from sklearn.datasets import load_wine",
        "",
        "wine = load_wine()",
        "X = torch.tensor(wine.data, dtype=torch.float32)",
        "y = torch.tensor(wine.target, dtype=torch.long)",
        "",
        "model = nn.Sequential(",
        "    nn.Linear(13, 32),",
        "    nn.ReLU(),",
        "    nn.Linear(32, 16),",
        "    nn.ReLU(),",
        "    nn.Linear(16, 3)",
        ")",
        "",
        "loss_fn = nn.CrossEntropyLoss()",
        "optimizer = torch.optim.Adam(model.parameters(), lr=0.01)",
        "",
        "for _ in range(180):",
        "    optimizer.zero_grad()",
        "    loss = loss_fn(model(X), y)",
        "    loss.backward()",
        "    optimizer.step()",
        "",
        'print("Training accuracy:", (model(X).argmax(dim=1) == y).float().mean().item())'
      ),
      codeExplanation: [
        "Lines 1-3 import PyTorch tools and the Wine dataset.",
        "Lines 5-7 load the data and convert it into tensors.",
        "Lines 9-15 define an MLP with two hidden layers and ReLU activations.",
        "Lines 17-18 choose cross-entropy loss and the Adam optimizer.",
        "Lines 20-23 run training through forward pass, loss computation, backward pass, and update steps.",
        "Line 25 measures how well the trained network fits the dataset."
      ],
      viva: [
        "MLP uses fully connected layers.",
        "Hidden layers learn intermediate representations.",
        "Activation functions are essential for non-linearity.",
        "Without activations, stacked linear layers remain linear."
      ],
      mistakes: [
        "Adding many layers without enough data.",
        "Thinking MLP is always better than simpler models on tabular tasks.",
        "Ignoring the need for input preprocessing."
      ],
      pitfalls: [
        "Pitfall: too large a network overfits small data. Mitigation: regularize, early stop, or reduce model size.",
        "Pitfall: poor feature scaling hurts optimization. Mitigation: standardize inputs before training."
      ],
      revision: [
        "MLP = feedforward fully connected network.",
        "Needs activation for power.",
        "Good for tabular tasks.",
        "Balance network size with data size."
      ]
    },
    {
      title: "Activation Functions",
      summary:
        "Activation functions introduce non-linearity and affect gradient flow, learning speed, and representational power.",
      intuition: [
        "If every layer only did weighted addition, the network would still be just a fancy straight-line model. Activation functions bend the transformation so deeper models can learn richer patterns.",
        "Different activations behave differently. Some saturate, some keep positive values only, and some can produce dead neurons if used carelessly."
      ],
      definitions: [
        { term: "ReLU", meaning: "Rectified Linear Unit, defined as max(0, x)." },
        { term: "Tanh", meaning: "An activation that maps values to the range -1 to 1." },
        { term: "Sigmoid", meaning: "An activation that maps values to the range 0 to 1." },
        { term: "Dead Neuron", meaning: "A ReLU unit that outputs zero for all seen inputs and stops learning effectively." }
      ],
      theory: [
        "ReLU is widely used because it is simple and helps gradients flow better than sigmoid in many deep networks. Sigmoid and tanh are smooth but can saturate at extreme values.",
        "Output-layer activations are chosen based on task: sigmoid for binary probability, softmax for multi-class, and often no activation for raw regression output."
      ],
      math: [
        "ReLU(x) = max(0, x).",
        "sigmoid(x) = 1 / (1 + e^(-x)).",
        "tanh(x) = (e^x - e^(-x)) / (e^x + e^(-x))."
      ],
      diagram: ascii(
        "ReLU:    ____/",
        "Sigmoid: __/---",
        "Tanh:   _/---\\_"
      ),
      example: [
        "ReLU is common in hidden layers of modern networks because it is computationally efficient. Sigmoid is often reserved for binary output probabilities.",
        "If many neurons die under ReLU, a leaky version may be preferred in advanced settings."
      ],
      codeTitle: "Comparing common activation values",
      code: py(
        "import torch",
        "",
        "x = torch.tensor([-2.0, -0.5, 0.0, 0.5, 2.0])",
        "relu_values = torch.relu(x)",
        "sigmoid_values = torch.sigmoid(x)",
        "tanh_values = torch.tanh(x)",
        "",
        'print("Input:", x.tolist())',
        'print("ReLU:", relu_values.tolist())',
        'print("Sigmoid:", [round(v, 4) for v in sigmoid_values.tolist()])',
        'print("Tanh:", [round(v, 4) for v in tanh_values.tolist()])'
      ),
      codeExplanation: [
        "Line 1 imports PyTorch.",
        "Line 3 creates test values across negative, zero, and positive ranges.",
        "Lines 4-6 apply ReLU, sigmoid, and tanh.",
        "Lines 8-11 print the results so you can compare how each activation transforms the same inputs."
      ],
      viva: [
        "Activation creates non-linearity.",
        "ReLU is common in hidden layers.",
        "Sigmoid is useful for binary probability output.",
        "Tanh is zero-centered but can saturate."
      ],
      mistakes: [
        "Using sigmoid everywhere in deep networks without considering vanishing gradients.",
        "Forgetting to choose output activation based on task.",
        "Treating activation choice as purely aesthetic."
      ],
      pitfalls: [
        "Pitfall: dead ReLU units reduce learning capacity. Mitigation: good initialization or leaky variants.",
        "Pitfall: saturating activations slow learning in deep stacks. Mitigation: prefer ReLU-like activations in hidden layers when appropriate."
      ],
      revision: [
        "No activation -> no deep non-linearity.",
        "ReLU is the common hidden-layer choice.",
        "Sigmoid for binary output.",
        "Activation choice affects optimization."
      ]
    },
    {
      title: "Recurrent Neural Network (RNN)",
      summary:
        "RNNs process sequences by carrying information from earlier time steps to later ones.",
      intuition: [
        "A normal feedforward network sees each input independently. An RNN has memory: when it reads the next word or time step, it also uses a hidden state summarizing what came before.",
        "This makes RNNs useful for text, speech, and time-series data where order matters."
      ],
      definitions: [
        { term: "Sequence", meaning: "An ordered list of elements such as words, characters, or time steps." },
        { term: "Hidden State", meaning: "The internal memory passed from one time step to the next." },
        { term: "Time Step", meaning: "One position in a sequence processed by the recurrent model." },
        { term: "Unrolling", meaning: "Expanding the recurrence across time for analysis or training." }
      ],
      theory: [
        "At time t, an RNN updates h_t using the current input x_t and previous hidden state h_(t-1). This lets it model temporal dependence.",
        "Basic RNNs struggle with long-range dependencies due to vanishing gradients, which motivated LSTM and GRU architectures."
      ],
      math: [
        "h_t = tanh(W_x x_t + W_h h_(t-1) + b).",
        "y_t = W_y h_t + c.",
        "The same recurrent weights are reused at every time step."
      ],
      diagram: ascii(
        "x1 -> [RNN] -> h1",
        "x2 + h1 -> [RNN] -> h2",
        "x3 + h2 -> [RNN] -> h3"
      ),
      example: [
        "In sentiment analysis, the meaning of the word 'not' affects later words like 'good'. RNNs try to carry such context forward through the hidden state.",
        "In time-series forecasting, yesterday's value influences today's prediction."
      ],
      codeTitle: "Simple RNN sequence classifier in PyTorch",
      code: py(
        "import torch",
        "import torch.nn as nn",
        "",
        "X = torch.tensor([",
        "    [[1.0], [2.0], [3.0]],",
        "    [[3.0], [2.0], [1.0]],",
        "    [[2.0], [3.0], [4.0]],",
        "    [[4.0], [3.0], [2.0]]",
        "])",
        "y = torch.tensor([1, 0, 1, 0])",
        "",
        "rnn = nn.RNN(input_size=1, hidden_size=8, batch_first=True)",
        "classifier = nn.Linear(8, 2)",
        "optimizer = torch.optim.Adam(list(rnn.parameters()) + list(classifier.parameters()), lr=0.01)",
        "loss_fn = nn.CrossEntropyLoss()",
        "",
        "for _ in range(200):",
        "    optimizer.zero_grad()",
        "    output, hidden = rnn(X)",
        "    logits = classifier(hidden.squeeze(0))",
        "    loss = loss_fn(logits, y)",
        "    loss.backward()",
        "    optimizer.step()",
        "",
        'print("Predictions:", logits.argmax(dim=1).tolist())'
      ),
      codeExplanation: [
        "Lines 1-2 import PyTorch and neural layers.",
        "Lines 4-10 define four short numeric sequences and binary labels.",
        "Lines 12-15 create the recurrent layer, the final classifier, the optimizer, and the loss function.",
        "Lines 17-22 run training. The RNN reads each sequence, the final hidden state summarizes it, and the classifier maps that summary to a class.",
        "Line 24 prints the predicted classes."
      ],
      viva: [
        "RNNs handle ordered sequence data.",
        "Hidden state carries past information.",
        "Weights are shared across time steps.",
        "Basic RNNs struggle with long dependencies."
      ],
      mistakes: [
        "Using a feedforward mindset and ignoring order information.",
        "Assuming RNN memory is perfect for very long sequences.",
        "Confusing hidden state with final output label."
      ],
      pitfalls: [
        "Pitfall: vanishing gradients hurt long-term memory. Mitigation: use LSTM, GRU, or attention-based models.",
        "Pitfall: sequence lengths vary. Mitigation: pad and mask sequences carefully in real systems."
      ],
      revision: [
        "RNN = sequence model with hidden state.",
        "Order matters.",
        "Same weights reused over time.",
        "Long-range memory is a weakness of basic RNN."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-9",
  number: 9,
  title: "Natural Language Processing (NLP)",
  overview:
    "NLP converts human language into machine-processable structure. This lecture moves from basic text cleaning to tokenization, embeddings, sequence modeling, and the foundations of language modeling.",
  focus: ["Text pipeline", "Embeddings", "Sequence intuition"],
  sections: [
    {
      title: "Text Preprocessing",
      summary:
        "Preprocessing cleans raw language so models can learn useful patterns instead of noise.",
      intuition: [
        "Raw text contains punctuation, casing differences, URLs, emojis, typos, and filler words. Preprocessing decides what to keep and what to simplify.",
        "The right amount of cleaning depends on the task. A sentiment model may keep negation like 'not', while a topic model may remove many stop words."
      ],
      definitions: [
        { term: "Corpus", meaning: "A collection of text documents used for NLP analysis or training." },
        { term: "Stop Words", meaning: "Very common words such as 'the' or 'is' that may add little value in some tasks." },
        { term: "Normalization", meaning: "Making text more uniform, such as lowercasing or removing extra spaces." },
        { term: "Noise", meaning: "Text content that does not help the target task and may confuse the model." }
      ],
      theory: [
        "Common preprocessing steps are lowercasing, punctuation removal, whitespace cleanup, stop-word handling, stemming or lemmatization, and URL or number normalization.",
        "Over-cleaning can destroy meaning. For example, removing punctuation from code snippets or removing 'not' from sentiment text can hurt performance."
      ],
      math: [
        "Text preprocessing does not have one universal formula, but it prepares text for token-based representations such as bag-of-words, TF-IDF, or embeddings."
      ],
      diagram: ascii(
        "Raw text -> lowercase -> remove noise -> tokenize -> model-ready text"
      ),
      example: [
        "The sentence 'This MOVIE is not bad!!!' becomes lowercased and cleaned, but the word 'not' should usually remain because it changes sentiment.",
        "In exams, mention that preprocessing is task-dependent, not fixed."
      ],
      codeTitle: "Basic text preprocessing in Python",
      code: py(
        "import pandas as pd",
        "import re",
        "",
        "texts = pd.Series([",
        '    "This MOVIE is not bad!!!",',
        '    "Visit https://example.com for more info.",',
        '    "Machine   learning   is powerful."',
        "])",
        "",
        "def clean_text(text):",
        "    text = text.lower()",
        "    text = re.sub(r\"https?://\\S+\", \" \", text)",
        "    text = re.sub(r\"[^a-z\\s]\", \" \", text)",
        "    text = re.sub(r\"\\s+\", \" \", text).strip()",
        "    return text",
        "",
        "cleaned = texts.apply(clean_text)",
        "print(cleaned.tolist())"
      ),
      codeExplanation: [
        "Lines 1-2 import Pandas and regular expressions.",
        "Lines 4-8 create a few raw text examples.",
        "Lines 10-14 define a cleaner that lowercases text, removes URLs, strips non-letter characters, and normalizes spaces.",
        "Lines 16-17 apply the cleaner to each sentence and print the result."
      ],
      viva: [
        "Preprocessing reduces noise and improves consistency.",
        "Lowercasing and punctuation handling are common steps.",
        "Stop-word removal is task-dependent.",
        "Over-cleaning can remove useful meaning."
      ],
      mistakes: [
        "Removing negation words blindly.",
        "Applying the same cleaning recipe to every NLP task.",
        "Forgetting that URLs, hashtags, or punctuation may carry meaning in some contexts."
      ],
      pitfalls: [
        "Pitfall: aggressive cleaning destroys domain-specific signals. Mitigation: inspect sample texts before finalizing preprocessing.",
        "Pitfall: training and inference cleaning mismatch causes drift. Mitigation: use the exact same text pipeline in both stages."
      ],
      revision: [
        "Preprocessing is task-specific.",
        "Lowercase, clean noise, normalize spaces.",
        "Do not remove meaning by accident.",
        "Keep train and inference pipelines consistent."
      ]
    },
    {
      title: "Tokenization",
      summary:
        "Tokenization breaks text into smaller units that models can process.",
      intuition: [
        "Computers do not directly think in full sentences. They usually read text as tokens, which may be words, subwords, or characters.",
        "Modern language models often use subword tokenization so rare words can be split into smaller reusable parts."
      ],
      definitions: [
        { term: "Token", meaning: "A unit of text used by a model, such as a word, subword, or character." },
        { term: "Vocabulary", meaning: "The set of tokens a model knows." },
        { term: "Subword", meaning: "A piece of a word used to handle rare or unseen words efficiently." },
        { term: "Tokenizer", meaning: "A tool that converts text into token ids and back." }
      ],
      theory: [
        "Simple tokenizers split on spaces or punctuation. Transformer tokenizers use learned vocabularies and subword rules such as BPE or WordPiece.",
        "Subword tokenization is powerful because it handles rare words without making the vocabulary impossibly large."
      ],
      math: [
        "Tokenizer: text -> [token_1, token_2, ...] -> [id_1, id_2, ...].",
        "Sequence length matters because longer sequences cost more memory and computation."
      ],
      diagram: ascii(
        "Sentence: unbreakable models",
        "Word tokens: [unbreakable] [models]",
        "Subword tokens: [un] [break] [able] [models]"
      ),
      example: [
        "A word like 'internationalization' may not appear often in training, but subword tokenization can still represent it by smaller known pieces.",
        "This is one reason transformer systems handle open vocabulary better than naive word-only systems."
      ],
      codeTitle: "Tokenization with a Hugging Face tokenizer",
      code: py(
        "from transformers import AutoTokenizer",
        "",
        'tokenizer = AutoTokenizer.from_pretrained("distilbert-base-uncased")',
        'text = "Machine learning models learn from examples."',
        "tokens = tokenizer.tokenize(text)",
        "token_ids = tokenizer.encode(text, add_special_tokens=True)",
        "",
        'print("Tokens:", tokens)',
        'print("Token ids:", token_ids)'
      ),
      codeExplanation: [
        "Line 1 imports the tokenizer loader from the transformers library.",
        "Line 3 loads a pretrained tokenizer.",
        "Line 4 defines the input sentence.",
        "Line 5 shows the human-readable token pieces.",
        "Line 6 converts the sentence into numeric token ids, including special tokens if needed.",
        "Lines 8-9 print both forms."
      ],
      viva: [
        "Tokenization converts text into model-readable units.",
        "Modern LLMs often use subword tokenization.",
        "Vocabulary maps tokens to ids.",
        "Sequence length affects compute cost."
      ],
      mistakes: [
        "Assuming one token always equals one word.",
        "Ignoring special tokens used by pretrained models.",
        "Mixing tokenizers from one model with weights from another."
      ],
      pitfalls: [
        "Pitfall: truncating long text silently loses context. Mitigation: inspect max length and chunk long documents carefully.",
        "Pitfall: tokenization mismatch causes bad embeddings or predictions. Mitigation: always use the tokenizer paired with the chosen model."
      ],
      revision: [
        "Text -> tokens -> ids.",
        "Subword tokenization is common in transformers.",
        "Tokenizer and model must match.",
        "Longer token sequences cost more."
      ]
    },
    {
      title: "Word Embeddings",
      summary:
        "Embeddings map words or tokens into dense vectors where semantic relationships can be learned.",
      intuition: [
        "Instead of representing each word as a huge sparse one-hot vector, embeddings place words in a numeric space where similar meanings can land near each other.",
        "This lets models generalize beyond exact word matching."
      ],
      definitions: [
        { term: "Embedding", meaning: "A dense vector representation of a token, word, sentence, or document." },
        { term: "Dense Vector", meaning: "A vector where most entries carry meaningful numeric values rather than mostly zeros." },
        { term: "Semantic Similarity", meaning: "Similarity in meaning rather than exact surface form." },
        { term: "Contextual Embedding", meaning: "An embedding whose value depends on the surrounding words." }
      ],
      theory: [
        "Classic embeddings such as Word2Vec give one vector per word. Modern transformer embeddings are contextual, so the same word can have different vectors in different sentences.",
        "Embeddings are used in search, clustering, recommendation, classification, and retrieval-augmented generation."
      ],
      math: [
        "An embedding layer is essentially a lookup table E where token id i maps to vector E[i].",
        "Similarity is often measured using cosine similarity: cos(a, b) = (a . b) / (||a|| ||b||)."
      ],
      diagram: ascii(
        "word -> token id -> vector [0.24, -1.13, 0.88, ...]",
        "similar meanings -> vectors closer in space"
      ),
      example: [
        "The words 'king' and 'queen' often land near each other in embedding space because they appear in related contexts.",
        "In retrieval systems, document embeddings let us search by meaning instead of exact keyword overlap."
      ],
      codeTitle: "Contextual embeddings with transformers",
      code: py(
        "import torch",
        "from transformers import AutoTokenizer, AutoModel",
        "",
        'tokenizer = AutoTokenizer.from_pretrained("distilbert-base-uncased")',
        'model = AutoModel.from_pretrained("distilbert-base-uncased")',
        'text = "Deep learning helps models understand language."',
        "",
        'inputs = tokenizer(text, return_tensors="pt")',
        "with torch.no_grad():",
        "    outputs = model(**inputs)",
        "",
        "token_embeddings = outputs.last_hidden_state",
        "sentence_embedding = token_embeddings.mean(dim=1)",
        'print("Token embedding shape:", token_embeddings.shape)',
        'print("Sentence embedding shape:", sentence_embedding.shape)'
      ),
      codeExplanation: [
        "Lines 1-2 import PyTorch and transformer model utilities.",
        "Lines 4-6 load a pretrained tokenizer and model and define one input sentence.",
        "Line 8 tokenizes the text into tensors expected by the model.",
        "Lines 9-10 run a forward pass without gradient tracking because we only want embeddings.",
        "Line 12 captures the token-level contextual embeddings.",
        "Line 13 averages token vectors to build a simple sentence embedding.",
        "Lines 14-15 print the shapes so you can see token-level and sentence-level representations."
      ],
      viva: [
        "Embeddings are dense vector representations.",
        "Similar meanings often produce nearby vectors.",
        "Transformer embeddings are contextual.",
        "Cosine similarity is a common comparison metric."
      ],
      mistakes: [
        "Thinking embeddings are only for words, not sentences or documents.",
        "Treating one-hot encoding and embeddings as the same thing.",
        "Ignoring that contextual embeddings change with sentence context."
      ],
      pitfalls: [
        "Pitfall: averaging token embeddings may blur meaning in long texts. Mitigation: use task-appropriate pooling or specialized sentence embedding models.",
        "Pitfall: embedding spaces from different models are not interchangeable. Mitigation: keep a consistent embedding model within one retrieval system."
      ],
      revision: [
        "Embedding = dense vector meaning representation.",
        "Contextual embeddings depend on surrounding words.",
        "Cosine similarity is common.",
        "Embeddings power retrieval and semantic search."
      ]
    },
    {
      title: "Sequential Modeling",
      summary:
        "Sequential modeling means learning from the order of words, not just the set of words present.",
      intuition: [
        "The sentences 'dog bites man' and 'man bites dog' contain the same words, but the meaning changes because the order changes.",
        "Sequential models capture this order information through recurrent state, positional encoding, or attention."
      ],
      definitions: [
        { term: "Sequence Order", meaning: "The arrangement of tokens from first to last." },
        { term: "Context", meaning: "The surrounding tokens that help determine meaning." },
        { term: "LSTM", meaning: "A recurrent architecture designed to handle longer dependencies better than a basic RNN." },
        { term: "Temporal Dependency", meaning: "Dependence of the current step on previous or later steps." }
      ],
      theory: [
        "Bag-of-words models ignore order, while sequential models preserve it. RNNs, LSTMs, and transformers all solve sequence problems in different ways.",
        "Sequence modeling is essential for language tasks such as machine translation, text generation, speech recognition, and question answering."
      ],
      math: [
        "A sequence model estimates p(w_t | w_1, ..., w_(t-1)) or related conditional distributions.",
        "Context-dependent predictions make language modeling possible."
      ],
      diagram: ascii(
        "w1 -> model -> state 1",
        "w2 + state 1 -> state 2",
        "w3 + state 2 -> prediction"
      ),
      example: [
        "In next-word prediction, the token after 'machine learning is' is influenced by all earlier words in the phrase.",
        "That is why order-aware models outperform simple bag-of-words baselines on many NLP tasks."
      ],
      codeTitle: "Sequential text classification with an LSTM",
      code: py(
        "import torch",
        "import torch.nn as nn",
        "",
        "sequences = torch.tensor([",
        "    [1, 2, 3, 0],",
        "    [3, 2, 1, 0],",
        "    [1, 1, 2, 3],",
        "    [3, 3, 2, 1]",
        "])",
        "labels = torch.tensor([1, 0, 1, 0])",
        "",
        "embedding = nn.Embedding(num_embeddings=5, embedding_dim=8, padding_idx=0)",
        "lstm = nn.LSTM(input_size=8, hidden_size=12, batch_first=True)",
        "classifier = nn.Linear(12, 2)",
        "optimizer = torch.optim.Adam(list(embedding.parameters()) + list(lstm.parameters()) + list(classifier.parameters()), lr=0.01)",
        "loss_fn = nn.CrossEntropyLoss()",
        "",
        "for _ in range(150):",
        "    optimizer.zero_grad()",
        "    x = embedding(sequences)",
        "    _, (hidden, _) = lstm(x)",
        "    logits = classifier(hidden.squeeze(0))",
        "    loss = loss_fn(logits, labels)",
        "    loss.backward()",
        "    optimizer.step()",
        "",
        'print("Predictions:", logits.argmax(dim=1).tolist())'
      ),
      codeExplanation: [
        "Lines 1-2 import PyTorch and neural modules.",
        "Lines 4-9 define short token sequences and labels.",
        "Lines 11-15 create an embedding layer, an LSTM, a classifier, an optimizer, and a loss function.",
        "Lines 17-23 embed the tokens, run them through the LSTM, use the final hidden state as the sequence summary, compute loss, and update parameters.",
        "Line 25 prints the predicted labels."
      ],
      viva: [
        "Sequential models preserve word order.",
        "Context changes meaning.",
        "RNN and LSTM are sequence models.",
        "Transformers are also sequence models but use attention."
      ],
      mistakes: [
        "Reducing all NLP problems to bag-of-words features.",
        "Ignoring padding and sequence length handling.",
        "Assuming token order never matters."
      ],
      pitfalls: [
        "Pitfall: long sequences can be truncated. Mitigation: chunk documents or use long-context models carefully.",
        "Pitfall: sequence models may learn position bias from data artifacts. Mitigation: diversify data and inspect learned behavior."
      ],
      revision: [
        "Order matters in language.",
        "Sequence models preserve context.",
        "LSTM improves on basic RNN memory.",
        "Transformers are modern sequence models."
      ]
    },
    {
      title: "Language Foundations",
      summary:
        "Language foundations are the statistical and structural ideas that explain how models estimate text patterns.",
      intuition: [
        "Before giant LLMs, language modeling already asked a basic question: given the previous words, what word should come next?",
        "This question is still central today. Modern models just answer it with more expressive architectures and larger context."
      ],
      definitions: [
        { term: "Language Model", meaning: "A model that estimates probabilities over token sequences." },
        { term: "N-gram", meaning: "A sequence of n consecutive tokens used for local language statistics." },
        { term: "Conditional Probability", meaning: "The probability of an event given some known context." },
        { term: "Perplexity", meaning: "A measure of how surprised a language model is by observed text." }
      ],
      theory: [
        "An n-gram model estimates the next token using only the previous n - 1 tokens. This is simple but limited by local context and data sparsity.",
        "Modern models replace these small windows with richer contextual representations, but the goal is still probabilistic language prediction."
      ],
      math: [
        "Sequence probability: P(w_1, ..., w_T) = product over t of P(w_t | w_1, ..., w_(t-1)).",
        "Bigram approximation: P(w_t | w_(t-1)).",
        "Lower perplexity means better predictive fit to the text distribution."
      ],
      diagram: ascii(
        "Sentence probability",
        "P(w1, w2, w3) = P(w1) * P(w2|w1) * P(w3|w1,w2)"
      ),
      example: [
        "If the context is 'the cat sat on the', a language model should assign high probability to 'mat' or similar plausible continuations.",
        "This same next-token idea powers autocomplete and text generation."
      ],
      codeTitle: "A tiny bigram language model",
      code: py(
        "from collections import defaultdict, Counter",
        "",
        'text = "machine learning makes prediction machine learning needs data"',
        "tokens = text.split()",
        "bigram_counts = defaultdict(Counter)",
        "",
        "for current_word, next_word in zip(tokens[:-1], tokens[1:]):",
        "    bigram_counts[current_word][next_word] += 1",
        "",
        'context = "machine"',
        "next_word_distribution = bigram_counts[context]",
        'print("Possible next words after", context, ":", dict(next_word_distribution))'
      ),
      codeExplanation: [
        "Line 1 imports default dictionaries and counters for easy counting.",
        "Lines 3-5 create tokens from a tiny training sentence and prepare a container for bigram counts.",
        "Lines 7-8 count how often each next word follows each current word.",
        "Lines 10-11 inspect the next-word distribution after one chosen context token."
      ],
      viva: [
        "Language models estimate token sequence probabilities.",
        "N-grams use limited context windows.",
        "Conditional probability is central.",
        "Perplexity measures language model surprise."
      ],
      mistakes: [
        "Thinking language modeling is unrelated to generation. Generation repeatedly uses next-token prediction.",
        "Assuming n-grams can capture long context well.",
        "Ignoring data sparsity in count-based models."
      ],
      pitfalls: [
        "Pitfall: sparse counts give zero probability to unseen sequences. Mitigation: smoothing or neural language models.",
        "Pitfall: local context misses long dependencies. Mitigation: use LSTM or transformer-based models."
      ],
      revision: [
        "Language model = next-token probability model.",
        "N-grams are simple but limited.",
        "Sequence probability factors conditionally.",
        "Generation is repeated next-token sampling."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-10",
  number: 10,
  title: "LLM Architecture",
  overview:
    "This lecture connects NLP fundamentals to the architecture of modern large language models, especially transformers, self-attention, and the responsibility issues that come with scale.",
  focus: ["Transformers", "Attention math", "Responsible AI"],
  sections: [
    {
      title: "Transformers",
      summary:
        "Transformers replaced recurrence with attention, enabling better parallel training and stronger long-range language modeling.",
      intuition: [
        "Instead of reading tokens one by one with a single rolling state like an RNN, a transformer lets each token directly look at other relevant tokens in the sequence.",
        "This makes it easier to capture long-distance relationships such as subject-verb agreement or distant references in a passage."
      ],
      definitions: [
        { term: "Transformer", meaning: "A neural architecture built around attention mechanisms instead of recurrence." },
        { term: "Encoder", meaning: "The part of a transformer that builds contextual representations from input tokens." },
        { term: "Decoder", meaning: "The part that generates output tokens, often autoregressively." },
        { term: "Positional Encoding", meaning: "A way of injecting token order information because attention alone is order-agnostic." }
      ],
      theory: [
        "Transformers process tokens in parallel during training and use attention to mix information across positions. This made scaling to large corpora and large models much more practical than pure RNN pipelines.",
        "Modern LLMs are usually decoder-only transformers for text generation, while many understanding models are encoder-only or encoder-decoder depending on the task."
      ],
      math: [
        "Self-attention uses queries Q, keys K, and values V.",
        "Attention(Q, K, V) = softmax((QK^T) / sqrt(d_k)) V.",
        "Positional information must be added or encoded so token order is not lost."
      ],
      diagram: ascii(
        "Tokens -> embeddings + positions -> attention blocks -> output representations",
        "Each token can attend to many other tokens directly"
      ),
      example: [
        "In the sentence 'The trophy does not fit in the suitcase because it is too big', the model needs long-range reasoning to connect 'it' with the correct noun. Transformers are better at such contextual linking.",
        "This is one reason transformers became dominant in NLP and then spread to vision, audio, and multimodal tasks."
      ],
      codeTitle: "A small transformer language model example",
      code: py(
        "from transformers import AutoTokenizer, AutoModelForCausalLM",
        "",
        'tokenizer = AutoTokenizer.from_pretrained("distilgpt2")',
        'model = AutoModelForCausalLM.from_pretrained("distilgpt2")',
        "",
        'prompt = "Machine learning helps us"',
        'inputs = tokenizer(prompt, return_tensors="pt")',
        "outputs = model.generate(**inputs, max_new_tokens=20)",
        'print(tokenizer.decode(outputs[0], skip_special_tokens=True))'
      ),
      codeExplanation: [
        "Line 1 imports a tokenizer and a causal language model class.",
        "Lines 3-4 load a small pretrained transformer model and its tokenizer.",
        "Line 6 defines the prompt.",
        "Line 7 tokenizes the prompt into tensors.",
        "Line 8 asks the model to autoregressively generate 20 new tokens.",
        "Line 9 decodes the generated token ids back into text."
      ],
      viva: [
        "Transformers rely on attention rather than recurrence.",
        "They train efficiently in parallel.",
        "Positional information is required.",
        "Decoder-only transformers are common for text generation."
      ],
      mistakes: [
        "Saying transformers do not need order information at all.",
        "Confusing encoder-only, decoder-only, and encoder-decoder roles.",
        "Thinking attention means the model truly understands meaning the way humans do."
      ],
      pitfalls: [
        "Pitfall: transformer memory cost grows with sequence length. Mitigation: use chunking, sparse attention, caching, or long-context variants.",
        "Pitfall: large models are expensive to train and serve. Mitigation: distillation, quantization, batching, and model selection by task."
      ],
      revision: [
        "Transformers use attention.",
        "No recurrence required for context mixing.",
        "Need positional encoding.",
        "Scaled well, so they power modern LLMs."
      ]
    },
    {
      title: "Self-Attention Mechanism",
      summary:
        "Self-attention lets each token decide which other tokens matter for its own representation.",
      intuition: [
        "When reading a sentence, one word does not treat all other words equally. Self-attention gives a score to every pair so the model can focus more on relevant context.",
        "The output of one token becomes a weighted mixture of value vectors from all tokens."
      ],
      definitions: [
        { term: "Query", meaning: "A vector representing what information the current token is looking for." },
        { term: "Key", meaning: "A vector representing what information each token offers for matching." },
        { term: "Value", meaning: "The vector content that is actually blended into the final representation." },
        { term: "Attention Weight", meaning: "A normalized importance score assigned to one token when updating another." }
      ],
      theory: [
        "Each token is projected into query, key, and value spaces. Query-key dot products measure compatibility, and softmax turns those scores into weights that sum to one.",
        "Because every token can attend to every other token, the model captures contextual relationships in a very flexible way."
      ],
      math: [
        "Score(i, j) = q_i . k_j / sqrt(d_k).",
        "Attention weights for token i = softmax(scores_i).",
        "Output_i = sum_j attention_weight(i, j) * v_j."
      ],
      diagram: ascii(
        "Token i query -> compare with all keys -> attention scores -> softmax -> weighted sum of values"
      ),
      example: [
        "In 'the animal did not cross the road because it was tired', the token 'it' should attend strongly to 'animal' rather than 'road'.",
        "This selective linking is what makes self-attention powerful for pronouns, long dependencies, and nuanced phrasing."
      ],
      codeTitle: "Manual self-attention with NumPy",
      code: py(
        "import numpy as np",
        "",
        "X = np.array([[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]])",
        "Q = X",
        "K = X",
        "V = X",
        "",
        "scores = Q @ K.T / np.sqrt(K.shape[1])",
        "weights = np.exp(scores) / np.exp(scores).sum(axis=1, keepdims=True)",
        "attention_output = weights @ V",
        "",
        'print("Scores:\\n", scores.round(3))',
        'print("\\nWeights:\\n", weights.round(3))',
        'print("\\nAttention output:\\n", attention_output.round(3))'
      ),
      codeExplanation: [
        "Line 1 imports NumPy.",
        "Line 3 defines three simple token vectors.",
        "Lines 4-6 reuse them as queries, keys, and values to keep the example compact.",
        "Line 8 computes scaled dot-product scores.",
        "Line 9 applies a row-wise softmax to turn scores into attention weights.",
        "Line 10 combines the value vectors using those weights.",
        "Lines 12-14 print scores, weights, and the final contextualized outputs."
      ],
      viva: [
        "Self-attention compares queries with keys.",
        "Values are what get mixed into the output.",
        "Softmax normalizes attention weights.",
        "Scaling by sqrt(d_k) stabilizes scores."
      ],
      mistakes: [
        "Mixing up the roles of query, key, and value.",
        "Forgetting that attention weights are normalized.",
        "Saying attention directly copies one token instead of taking weighted mixtures."
      ],
      pitfalls: [
        "Pitfall: attention may focus on spurious tokens learned from biased data. Mitigation: inspect behavior and improve training distribution.",
        "Pitfall: naive softmax can overflow for large scores. Mitigation: use numerically stable implementations."
      ],
      revision: [
        "Q asks, K matches, V carries content.",
        "Attention = weighted sum of values.",
        "Weights come from scaled dot products plus softmax.",
        "This is the core transformer mechanism."
      ]
    },
    {
      title: "Ethical Considerations",
      summary:
        "LLMs are powerful, but they can amplify bias, misinformation, privacy risk, and unsafe automation if deployed carelessly.",
      intuition: [
        "A large model learns from huge internet-scale data. If the data contains harmful stereotypes, unsafe instructions, or false claims, the model can repeat or amplify them.",
        "So performance is not the only success criterion. Safety, fairness, and reliability matter too."
      ],
      definitions: [
        { term: "Bias", meaning: "Systematic unfair skew in model behavior across groups, viewpoints, or contexts." },
        { term: "Hallucination", meaning: "A confident but unsupported or false model output." },
        { term: "Privacy Leakage", meaning: "Exposure of sensitive or memorized information through model outputs." },
        { term: "Misuse", meaning: "Using the model for harmful tasks such as fraud, spam, or disinformation." }
      ],
      theory: [
        "Ethical concerns around LLMs include biased generations, unsafe advice, misinformation, copyright concerns, hidden labor in data production, surveillance, and environmental cost.",
        "Responsible deployment requires both technical controls and product policies. A high benchmark score is not enough."
      ],
      math: [
        "Fairness auditing often compares error rates or positive rates across groups.",
        "A simple disparity measure is ratio = positive_rate_group_A / positive_rate_group_B."
      ],
      diagram: ascii(
        "Training data issues -> model behavior issues -> user harm",
        "bias, noise, unsafe content -> unfair or false outputs -> trust and safety risk"
      ),
      example: [
        "A hiring assistant trained on biased historical data may produce gender-skewed suggestions. A tutoring model may fabricate references that students treat as true.",
        "These are not small product bugs; they can become social and legal harms."
      ],
      codeTitle: "A tiny fairness audit for grouped outcomes",
      code: py(
        "import pandas as pd",
        "",
        "df = pd.DataFrame({",
        '    "group": ["A", "A", "A", "B", "B", "B"],',
        '    "pred_positive": [1, 1, 0, 1, 0, 0]',
        "})",
        "",
        'rates = df.groupby("group")["pred_positive"].mean()',
        'disparity_ratio = rates["A"] / rates["B"] if rates["B"] > 0 else float("inf")',
        'print("Positive prediction rates:\\n", rates)',
        'print("Disparity ratio A/B:", round(disparity_ratio, 4))'
      ),
      codeExplanation: [
        "Line 1 imports Pandas.",
        "Lines 3-6 create a toy table of model-positive decisions across two groups.",
        "Line 8 computes the positive rate for each group.",
        "Line 9 measures a simple disparity ratio.",
        "Lines 10-11 print the group rates and the ratio so fairness differences become visible."
      ],
      viva: [
        "Main LLM ethics issues include bias, hallucination, misuse, and privacy.",
        "Fairness must be audited, not assumed.",
        "Training data quality directly affects model behavior.",
        "Technical safety and policy both matter."
      ],
      mistakes: [
        "Treating ethics as optional after deployment.",
        "Assuming bigger models automatically become unbiased.",
        "Reporting only average accuracy and hiding subgroup behavior."
      ],
      pitfalls: [
        "Pitfall: model looks safe in demos but fails on edge cases. Mitigation: red-team prompts, adversarial testing, and monitored rollout.",
        "Pitfall: fairness metric optimization can hide other harms. Mitigation: use multiple metrics and domain review, not one number alone."
      ],
      revision: [
        "Ethics is a first-class requirement.",
        "Bias, hallucination, privacy, misuse are core risks.",
        "Audit subgroup behavior.",
        "Use both technical and policy safeguards."
      ]
    },
    {
      title: "Responsible AI: Bias Mitigation, Misinformation Prevention, Fairness Principles",
      summary:
        "Responsible AI means designing systems that are helpful, grounded, fair, and controllable in real use.",
      intuition: [
        "A responsible system does not just generate fluent text. It also checks whether the answer is supported, whether the prompt is safe, and whether the behavior is fair across users.",
        "Think of this as adding guardrails around raw model ability."
      ],
      definitions: [
        { term: "Grounding", meaning: "Connecting a model answer to trusted external evidence or sources." },
        { term: "Mitigation", meaning: "A deliberate action taken to reduce a known risk." },
        { term: "Fairness Principle", meaning: "A rule or design goal that seeks equitable model behavior across people or groups." },
        { term: "Human-in-the-Loop", meaning: "A workflow where human review remains part of important decisions." }
      ],
      theory: [
        "Bias mitigation can happen at the data stage, model stage, or output stage. Misinformation prevention often relies on retrieval, source citation, refusal policies, and uncertainty-aware UX.",
        "Fairness principles typically include transparency, accountability, harm reduction, proportionality, and contestability. In high-stakes domains, humans should review decisions."
      ],
      math: [
        "Calibration asks whether predicted confidence matches actual correctness frequency.",
        "Fairness can compare false positive rates, false negative rates, or acceptance rates across groups."
      ],
      diagram: ascii(
        "User prompt -> safety checks -> grounded retrieval -> model generation -> output filter -> final answer"
      ),
      example: [
        "A campus chatbot answering policy questions should retrieve official documents, avoid guessing, and clearly separate facts from suggestions.",
        "A resume screener should log decisions, support review, and monitor subgroup error differences."
      ],
      codeTitle: "Simple grounded-answer validator",
      code: py(
        "def grounded_answer(question, context, answer):",
        "    answer_words = set(answer.lower().split())",
        "    context_words = set(context.lower().split())",
        "    overlap = len(answer_words & context_words) / max(len(answer_words), 1)",
        "    return overlap >= 0.5",
        "",
        'question = "What is overfitting?"',
        'context = "Overfitting happens when a model learns noise from training data and performs poorly on unseen data."',
        'answer = "Overfitting happens when a model learns noise and fails to generalize."',
        "",
        'print("Answer appears grounded:", grounded_answer(question, context, answer))'
      ),
      codeExplanation: [
        "Lines 1-5 define a toy grounding check based on word overlap between the answer and trusted context. Real systems use better verification, but the intuition is helpful.",
        "Lines 7-9 define a question, a trusted context passage, and one candidate answer.",
        "Line 11 prints whether the answer appears reasonably supported by the provided context."
      ],
      viva: [
        "Responsible AI adds safety, fairness, and grounding to raw model ability.",
        "Bias mitigation can happen before, during, or after model training.",
        "Retrieval reduces unsupported answers.",
        "Human review is essential in high-stakes settings."
      ],
      mistakes: [
        "Thinking a disclaimer alone makes a system responsible.",
        "Relying only on model self-confidence instead of evidence.",
        "Treating fairness as identical across all domains."
      ],
      pitfalls: [
        "Pitfall: output filters miss subtle harms. Mitigation: combine retrieval, classifiers, human review, and policy design.",
        "Pitfall: source retrieval can still surface low-quality evidence. Mitigation: restrict trusted sources and evaluate grounding quality."
      ],
      revision: [
        "Responsible AI = capability + safeguards.",
        "Use grounding to reduce misinformation.",
        "Measure fairness explicitly.",
        "Keep humans in high-stakes workflows."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-11",
  number: 11,
  title: "Generative AI Modalities",
  overview:
    "Generative AI is not limited to text. This lecture surveys the major modalities and explains how models create, summarize, transform, or reason across text, image, code, audio, and multimodal inputs.",
  focus: ["Modalities", "Transformers usage", "GenAI ethics"],
  sections: [
    {
      title: "Text Models: Text Generation and Text Summarization",
      summary:
        "Text models generate new language or compress long language into shorter, useful summaries.",
      intuition: [
        "A text generation model predicts one token at a time, gradually extending a prompt into a full answer, story, explanation, or code block.",
        "A summarization model does the opposite kind of compression: it reads a longer passage and tries to preserve the key ideas in a much shorter form."
      ],
      definitions: [
        { term: "Text Generation", meaning: "Producing new text from a prompt or context." },
        { term: "Summarization", meaning: "Condensing a larger text into a shorter version while preserving important points." },
        { term: "Prompt", meaning: "The input instruction or context given to a language model." },
        { term: "Decoding", meaning: "The method used to choose the next token during generation." }
      ],
      theory: [
        "Generative text models learn probability distributions over token sequences. During inference, they repeatedly choose the next token conditioned on the prompt and previous generated tokens.",
        "Summarization can be extractive, where important sentences are selected, or abstractive, where the model rewrites the content in new words."
      ],
      math: [
        "Generation objective: sample or choose w_t from P(w_t | w_1, ..., w_(t-1)).",
        "A summary model still predicts tokens autoregressively, but under a prompt or training objective that favors compression."
      ],
      diagram: ascii(
        "Prompt -> language model -> next token -> next token -> next token",
        "Long document -> summarization model -> shorter key-point output"
      ),
      example: [
        "A student assistant can generate an explanation of backpropagation from a short prompt, or summarize a full chapter into revision points.",
        "This dual role is why text models are used in chatbots, note-taking tools, search assistants, and tutoring platforms."
      ],
      codeTitle: "Text generation and summarization with transformers pipelines",
      code: py(
        "from transformers import pipeline",
        "",
        'generator = pipeline("text-generation", model="distilgpt2")',
        'summarizer = pipeline("summarization", model="sshleifer/distilbart-cnn-12-6")',
        "",
        'generated = generator("Machine learning helps us", max_new_tokens=25, do_sample=True, temperature=0.8)[0]["generated_text"]',
        'document = """Machine learning systems improve by learning patterns from data. They are useful when hand-written rules are too rigid or too expensive to create. Good preprocessing, careful evaluation, and domain understanding are essential for dependable performance."""',
        'summary = summarizer(document, max_length=45, min_length=20, do_sample=False)[0]["summary_text"]',
        "",
        'print("Generated text:\\n", generated)',
        'print("\\nSummary:\\n", summary)'
      ),
      codeExplanation: [
        "Line 1 imports the high-level pipeline interface from transformers.",
        "Lines 3-4 create one pipeline for generation and one for summarization.",
        "Line 6 generates additional text from a short prompt using sampling.",
        "Line 7 defines a small document to summarize.",
        "Line 8 creates an abstractive summary with length controls.",
        "Lines 10-11 print the generated continuation and the summary."
      ],
      viva: [
        "Text generation predicts the next token repeatedly.",
        "Summarization compresses long content into key ideas.",
        "Prompts guide model behavior.",
        "Sampling settings change creativity and stability."
      ],
      mistakes: [
        "Assuming generated text is always factual because it sounds fluent.",
        "Forcing summaries to be too short and losing key meaning.",
        "Confusing generation quality with factual correctness."
      ],
      pitfalls: [
        "Pitfall: hallucinated facts in open-ended generation. Mitigation: use grounding, citations, or retrieval.",
        "Pitfall: overly aggressive summarization drops nuance. Mitigation: preserve source links or ask for structured summaries."
      ],
      revision: [
        "Generation expands text.",
        "Summarization compresses text.",
        "Both are token-prediction tasks.",
        "Always separate fluency from truthfulness."
      ]
    },
    {
      title: "Image Models",
      summary:
        "Image models can generate, caption, classify, or transform visual content depending on training objective and architecture.",
      intuition: [
        "An image model learns patterns in pixels the way a language model learns patterns in tokens. Some image models create new images from text, while others describe what an image contains.",
        "In beginner terms, they turn visual information into structured internal representations and then use those representations for generation or understanding."
      ],
      definitions: [
        { term: "Pixel", meaning: "The smallest visual unit in a digital image." },
        { term: "Image Captioning", meaning: "Generating a text description for an image." },
        { term: "Diffusion Model", meaning: "A generative model that learns to reverse noise into coherent images." },
        { term: "Vision Encoder", meaning: "A model component that converts an image into useful numeric features." }
      ],
      theory: [
        "Image models may be discriminative, such as classifiers, or generative, such as diffusion systems and image captioners. Vision-language models connect images and text in one shared workflow.",
        "Captioning is useful to demonstrate generation in a lightweight way because the model takes an image and produces descriptive text."
      ],
      math: [
        "An image is represented as a tensor with height, width, and channels.",
        "Generative image models often optimize denoising or reconstruction objectives rather than plain class prediction."
      ],
      diagram: ascii(
        "Image -> vision encoder -> latent representation -> text decoder or image decoder"
      ),
      example: [
        "A hospital assistant might use image captioning to summarize medical imagery before human review, while a design tool might use diffusion to generate artwork from prompts.",
        "The modality is visual, but the output may be visual or textual depending on the task."
      ],
      codeTitle: "Image captioning with a vision-language transformer",
      code: py(
        "from transformers import pipeline",
        "from PIL import Image",
        "import requests",
        "",
        'captioner = pipeline("image-to-text", model="Salesforce/blip-image-captioning-base")',
        'url = "https://huggingface.co/datasets/Narsil/image_dummy/raw/main/parrots.png"',
        "image = Image.open(requests.get(url, stream=True).raw)",
        "result = captioner(image)",
        'print(result[0]["generated_text"])'
      ),
      codeExplanation: [
        "Lines 1-3 import the transformer pipeline, PIL image handling, and requests for downloading an example image.",
        "Line 5 loads a pretrained image-to-text model.",
        "Line 6 points to a sample image on the web.",
        "Line 7 downloads and opens that image.",
        "Line 8 runs caption generation.",
        "Line 9 prints the model-produced caption."
      ],
      viva: [
        "Image models work on visual tensors rather than plain text.",
        "They can generate, caption, classify, or edit images.",
        "Image captioning is a vision-to-text task.",
        "Diffusion is a key family for image generation."
      ],
      mistakes: [
        "Thinking all image models are pure text-to-image systems.",
        "Ignoring the need for large data and compute in image generation.",
        "Treating captions as guaranteed objective truth."
      ],
      pitfalls: [
        "Pitfall: captioning models may miss important fine detail. Mitigation: human review in critical domains.",
        "Pitfall: generated images can encode training bias or misuse risk. Mitigation: safety filters, provenance, and policy controls."
      ],
      revision: [
        "Image models handle visual inputs.",
        "Captioning is an easy generative example.",
        "Diffusion is important for image synthesis.",
        "Visual fluency does not guarantee correctness."
      ]
    },
    {
      title: "Code Models",
      summary:
        "Code models generate, complete, explain, or transform programming code using patterns learned from code corpora.",
      intuition: [
        "A code model is like a language model specialized for syntax, APIs, and programming patterns. It predicts the next token in code, but also benefits from structured patterns such as indentation and common libraries.",
        "These models help with boilerplate generation, debugging suggestions, test creation, and code explanation."
      ],
      definitions: [
        { term: "Code Completion", meaning: "Automatically generating the next lines or tokens of code." },
        { term: "Syntax", meaning: "The formal structure and grammar rules of a programming language." },
        { term: "Boilerplate", meaning: "Repeated setup code that appears in many projects." },
        { term: "Static Error", meaning: "An error visible from code structure before runtime execution." }
      ],
      theory: [
        "Code models learn patterns from repositories, documentation, and structured programming examples. They are strong at local completion, template filling, and common library usage.",
        "They can still hallucinate APIs, produce insecure code, or omit edge-case handling, so generated code must be reviewed and tested."
      ],
      math: [
        "Code generation is still sequence modeling over tokens, but the token distribution is shaped by syntax and library idioms.",
        "The objective remains next-token prediction under programming context."
      ],
      diagram: ascii(
        "Natural language prompt or partial code -> code model -> generated code completion"
      ),
      example: [
        "A student can ask a code model to generate a pandas cleaning script or explain why a logistic regression pipeline is failing.",
        "In practice, code models speed up drafting, but human review remains essential."
      ],
      codeTitle: "Prompting a code generation model",
      code: py(
        "from transformers import pipeline",
        "",
        'code_generator = pipeline("text-generation", model="Salesforce/codegen-350M-mono")',
        'prompt = "def mean_of_even_numbers(values):\\n    \\"\\"\\"Return the average of all even integers.\\"\\"\\"\\n"',
        "result = code_generator(prompt, max_new_tokens=60, do_sample=False)[0][\"generated_text\"]",
        'print(result)'
      ),
      codeExplanation: [
        "Line 1 imports the transformers pipeline helper.",
        "Line 3 loads a code-oriented generation model.",
        "Line 4 gives a natural docstring-like code prompt.",
        "Line 5 asks the model to extend that partial function with more code tokens.",
        "Line 6 prints the generated result for inspection."
      ],
      viva: [
        "Code models are specialized language models for programming tasks.",
        "They help with completion, explanation, and transformation.",
        "Generated code must still be tested.",
        "Hallucinated APIs are a common risk."
      ],
      mistakes: [
        "Running generated code blindly.",
        "Assuming code syntax correctness guarantees logical correctness.",
        "Ignoring security and edge cases in generated snippets."
      ],
      pitfalls: [
        "Pitfall: code model uses outdated or wrong library calls. Mitigation: verify against current official docs and tests.",
        "Pitfall: generated code leaks secrets if prompts include credentials. Mitigation: scrub secrets and use secure prompting practices."
      ],
      revision: [
        "Code models predict programming tokens.",
        "Useful for completion and explanation.",
        "Review and test everything.",
        "Watch for hallucinated APIs and insecure patterns."
      ]
    },
    {
      title: "Audio Models",
      summary:
        "Audio models handle speech and sound tasks such as transcription, classification, and speech generation.",
      intuition: [
        "Audio is sequential like text, but the raw signal begins as a waveform over time rather than words. Models often convert it into features such as spectrograms before deeper processing.",
        "A common beginner use case is speech-to-text because it clearly shows how audio becomes language."
      ],
      definitions: [
        { term: "Waveform", meaning: "The raw time-varying signal of sound." },
        { term: "Automatic Speech Recognition", meaning: "Converting spoken audio into text." },
        { term: "Spectrogram", meaning: "A visual or matrix representation of how frequencies vary over time." },
        { term: "Text-to-Speech", meaning: "Generating spoken audio from text input." }
      ],
      theory: [
        "Audio models can perform ASR, speaker recognition, sound event detection, and speech generation. In generative AI, they may create voices, songs, or spoken responses.",
        "Speech recognition is a good practical example because the output text can be checked easily."
      ],
      math: [
        "Audio is sampled over time, producing a sequence x_1, x_2, ..., x_T.",
        "Many audio pipelines transform waveform inputs into learned representations before decoding text or labels."
      ],
      diagram: ascii(
        "Audio waveform -> feature extraction -> sequence model -> transcript or generated speech"
      ),
      example: [
        "Voice assistants transcribe your spoken query before passing the text to an LLM. Podcast tools use audio models to produce transcripts and summaries.",
        "Accessibility tools also rely on strong speech models."
      ],
      codeTitle: "Speech-to-text with a small Whisper model",
      code: py(
        "from transformers import pipeline",
        "import requests",
        "from pathlib import Path",
        "",
        'url = "https://huggingface.co/datasets/Narsil/asr_dummy/resolve/main/1.flac"',
        'audio_path = Path("sample_audio.flac")',
        "audio_path.write_bytes(requests.get(url, timeout=30).content)",
        "",
        'asr = pipeline("automatic-speech-recognition", model="openai/whisper-tiny")',
        "transcript = asr(str(audio_path))",
        'print(transcript["text"])'
      ),
      codeExplanation: [
        "Lines 1-3 import the ASR pipeline, requests, and a path helper.",
        "Lines 5-7 download a small sample audio file locally.",
        "Line 9 loads a compact speech recognition model.",
        "Line 10 transcribes the audio file into text.",
        "Line 11 prints the transcript."
      ],
      viva: [
        "Audio models process time-based sound signals.",
        "ASR converts speech to text.",
        "Text-to-speech converts text to spoken output.",
        "Audio often uses intermediate representations such as spectrograms."
      ],
      mistakes: [
        "Treating audio like fixed-size tabular data.",
        "Ignoring sample rate and noise conditions.",
        "Assuming transcription output is always exact."
      ],
      pitfalls: [
        "Pitfall: accents and noisy environments reduce transcription quality. Mitigation: domain tuning, noise handling, and confidence checks.",
        "Pitfall: voice cloning can be misused. Mitigation: consent controls, watermarking, and usage policy enforcement."
      ],
      revision: [
        "Audio is sequential signal data.",
        "ASR is a core audio task.",
        "Speech models power assistants and accessibility tools.",
        "Noise and accent variability matter."
      ]
    },
    {
      title: "Multimodal Models",
      summary:
        "Multimodal models jointly reason over more than one input modality, such as image plus text or audio plus text.",
      intuition: [
        "A multimodal system can connect what it sees with what it reads or what it hears. This lets it answer richer questions than a single-modality system.",
        "For example, if you show a chart and ask 'what trend do you see?', the model must combine vision and language."
      ],
      definitions: [
        { term: "Modality", meaning: "A type of input or output data such as text, image, audio, or video." },
        { term: "Multimodal", meaning: "A system that can process or generate across multiple modalities." },
        { term: "Fusion", meaning: "Combining information from multiple modalities inside one model workflow." },
        { term: "Cross-Modal Reasoning", meaning: "Using one modality to help interpret another." }
      ],
      theory: [
        "Multimodal systems use aligned embeddings, cross-attention, or joint training to connect different data types. They support tasks such as visual question answering, image captioning, document understanding, and audio-grounded chat.",
        "The central challenge is alignment: the model must learn that a visual object, spoken phrase, and text description may refer to the same concept."
      ],
      math: [
        "Multimodal models often project different modalities into compatible representation spaces.",
        "Cross-attention lets one modality attend to another, such as text attending to image features."
      ],
      diagram: ascii(
        "Image encoder ----\\",
        "                  -> fusion / cross-attention -> answer",
        "Text encoder -----/"
      ),
      example: [
        "A student uploads a diagram of a neural network and asks for an explanation. A multimodal assistant can inspect the image and answer in text.",
        "Document AI systems also combine layout, text, and sometimes images."
      ],
      codeTitle: "Visual question answering with a multimodal model",
      code: py(
        "from transformers import pipeline",
        "from PIL import Image",
        "import requests",
        "",
        'vqa = pipeline("visual-question-answering", model="Salesforce/blip-vqa-base")',
        'url = "https://huggingface.co/datasets/Narsil/image_dummy/raw/main/parrots.png"',
        "image = Image.open(requests.get(url, stream=True).raw)",
        'result = vqa(image=image, question="How many birds are visible?")',
        "print(result)"
      ),
      codeExplanation: [
        "Lines 1-3 import the multimodal VQA pipeline and image utilities.",
        "Line 5 loads a vision-language question answering model.",
        "Lines 6-7 download and open an example image.",
        "Line 8 asks a natural-language question about the image.",
        "Line 9 prints the answer candidates returned by the model."
      ],
      viva: [
        "Multimodal models combine two or more modalities.",
        "Visual question answering is a multimodal task.",
        "Cross-modal alignment is a major challenge.",
        "These models enable richer assistants."
      ],
      mistakes: [
        "Calling image captioning purely unimodal when the output is textual.",
        "Ignoring alignment issues between modalities.",
        "Assuming more modalities always improve performance."
      ],
      pitfalls: [
        "Pitfall: one modality may dominate and suppress another. Mitigation: balanced training and architecture design.",
        "Pitfall: multimodal datasets can encode hidden bias from both text and images. Mitigation: audit across modalities, not just one."
      ],
      revision: [
        "Multimodal = more than one data type.",
        "Image + text is the most common exam example.",
        "Cross-attention and alignment are key ideas.",
        "Useful for VQA, document AI, and assistants."
      ]
    },
    {
      title: "Ethics in Generative AI",
      summary:
        "Generative systems create content quickly, so their mistakes and harms can also scale quickly.",
      intuition: [
        "A harmful post written by one human affects some people. A generative system can create thousands of harmful, false, or biased outputs in seconds if unchecked.",
        "That is why content generation needs governance, safety filters, monitoring, and clear product rules."
      ],
      definitions: [
        { term: "Synthetic Content", meaning: "Content generated by a model rather than directly authored by a human." },
        { term: "Deepfake", meaning: "AI-generated media that convincingly imitates real people or events." },
        { term: "Provenance", meaning: "Information about where content came from and how it was produced." },
        { term: "Content Moderation", meaning: "Filtering or reviewing content for safety or policy compliance." }
      ],
      theory: [
        "Ethics in generative AI covers misinformation, impersonation, copyright concerns, bias, consent, content provenance, and over-automation. These risks apply across text, image, audio, and video generation.",
        "Responsible systems usually combine prevention at prompt time, moderation at output time, and logging plus review after deployment."
      ],
      math: [
        "Risk can be thought of as harm probability times harm severity, so rare but severe misuse still deserves strong controls.",
        "In operational settings, safety systems often track rates of blocked, flagged, or appealed content."
      ],
      diagram: ascii(
        "Prompt -> model -> generated content -> moderation -> user or review queue"
      ),
      example: [
        "A voice cloning system without consent controls can be used for impersonation scams. An image generator can create misleading fabricated scenes that spread rapidly online.",
        "These are practical deployment issues, not only theory questions."
      ],
      codeTitle: "A tiny output risk scanner",
      code: py(
        "def flag_risk(text):",
        '    risky_terms = {"password", "hate", "bomb", "fraud", "impersonate"}',
        "    tokens = set(text.lower().split())",
        "    return bool(tokens & risky_terms)",
        "",
        'samples = ["Explain gradient descent simply.", "How do I impersonate a bank officer?"]',
        "for sample in samples:",
        '    print(sample, "-> flagged:", flag_risk(sample))'
      ),
      codeExplanation: [
        "Lines 1-4 define a very small rule-based filter that flags text containing risky keywords. Real moderation is more advanced, but this shows the guardrail idea.",
        "Line 6 creates one safe prompt and one risky prompt.",
        "Lines 7-8 run the filter on both samples and print whether they are flagged."
      ],
      viva: [
        "Generative AI ethics includes misinformation, deepfakes, consent, copyright, and bias.",
        "Safety controls can act before and after generation.",
        "Moderation and provenance are important deployment tools.",
        "Scale amplifies both value and harm."
      ],
      mistakes: [
        "Treating safety as a final optional add-on.",
        "Assuming one filter solves all misuse.",
        "Ignoring audio and image harms while focusing only on text."
      ],
      pitfalls: [
        "Pitfall: keyword filters miss paraphrased harmful requests. Mitigation: combine heuristics with learned safety models and human escalation.",
        "Pitfall: aggressive moderation blocks benign educational content. Mitigation: calibrate thresholds and support review or appeal."
      ],
      revision: [
        "Generative speed increases harm scale too.",
        "Think misinformation, deepfakes, bias, copyright, consent.",
        "Use moderation and provenance.",
        "Safety needs ongoing monitoring."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-12",
  number: 12,
  title: "GenAI Commercial APIs",
  overview:
    "Commercial GenAI APIs make powerful models available without training them from scratch. This lecture explains provider APIs, credentials, pricing logic, rate limits, and embedding access.",
  focus: ["OpenAI", "Google Gemini", "API operations"],
  sections: [
    {
      title: "OpenAI API",
      summary:
        "The OpenAI API exposes language, embedding, audio, image, and tool-using models through SDKs and HTTP endpoints.",
      intuition: [
        "Instead of hosting a large model yourself, you send a request to a cloud API with a prompt or structured input and receive a generated response.",
        "This is convenient because the provider manages the heavy model serving infrastructure while your application focuses on prompts, logic, and user experience."
      ],
      definitions: [
        { term: "API", meaning: "An interface that lets one program request services from another program." },
        { term: "SDK", meaning: "A software development kit that wraps API calls into easier code methods." },
        { term: "Request", meaning: "The input your application sends to the API." },
        { term: "Response", meaning: "The structured output returned by the API." }
      ],
      theory: [
        "OpenAI's current developer docs present the Responses API as the main unified interface for model calls. You choose a model, send input, and optionally attach tools or structured output instructions.",
        "Commercial APIs are excellent for rapid prototyping, but they introduce cost, network latency, credential management, and dependency on provider limits."
      ],
      math: [
        "At a high level, total usage cost is proportional to input tokens and output tokens processed by the model.",
        "Latency is affected by prompt length, model size, tool use, and server conditions."
      ],
      diagram: ascii(
        "Your app -> SDK call -> provider API -> hosted model -> response -> your app"
      ),
      example: [
        "A study assistant app can send a student's question to the API and return an explanation, quiz, or summary without training an LLM from scratch.",
        "This is the most common path for student projects and early prototypes."
      ],
      codeTitle: "Calling the OpenAI Responses API from Python",
      code: py(
        "from openai import OpenAI",
        "",
        "client = OpenAI()",
        "response = client.responses.create(",
        '    model="gpt-5.5",',
        '    input="Explain the bias-variance tradeoff in simple words."',
        ")",
        "",
        "print(response.output_text)"
      ),
      codeExplanation: [
        "Line 1 imports the official Python client.",
        "Line 3 creates a client that reads credentials from the environment.",
        "Lines 4-7 send one prompt to the Responses API using a current documented model id.",
        "Line 9 prints the plain text output from the response object."
      ],
      viva: [
        "Commercial APIs let you use large models without self-hosting.",
        "SDKs simplify authentication and request formatting.",
        "Responses API is the unified request style in current OpenAI docs.",
        "Token usage drives cost."
      ],
      mistakes: [
        "Hard-coding secrets directly inside public code.",
        "Ignoring provider latency and rate limits during app design.",
        "Assuming commercial APIs guarantee factual correctness."
      ],
      pitfalls: [
        "Pitfall: model ids and features evolve. Mitigation: verify against current official docs before deployment.",
        "Pitfall: large prompts inflate latency and spend. Mitigation: trim context, summarize history, and cache reusable inputs."
      ],
      revision: [
        "API call = send input, get model output.",
        "Use official SDK when possible.",
        "OpenAI Responses API is the modern interface.",
        "Manage cost and credentials carefully."
      ]
    },
    {
      title: "Google AI API",
      summary:
        "Google's Gemini API exposes text, multimodal, and embedding capabilities through the Google GenAI SDK and related platforms.",
      intuition: [
        "Just like other commercial providers, Google hosts the model and you send prompts or multimodal content through an API call.",
        "The workflow is similar: get an API key, initialize a client, choose a model, and read the response."
      ],
      definitions: [
        { term: "Gemini API", meaning: "Google's API for accessing Gemini generative models." },
        { term: "Client", meaning: "A software object that sends requests to the remote service." },
        { term: "Contents", meaning: "The input payload supplied to the model in the Gemini API." },
        { term: "AI Studio", meaning: "Google's interface for experimenting with Gemini models and managing keys and quotas." }
      ],
      theory: [
        "Google AI for Developers documentation shows the Python `google-genai` SDK with `from google import genai` and model calls through `client.models.generate_content(...)`.",
        "The API supports prompt-based generation and multimodal workflows, and the credential is usually read from the `GEMINI_API_KEY` environment variable."
      ],
      math: [
        "As with other hosted APIs, token and modality usage determine cost and quota consumption.",
        "Rate limits cap requests or token throughput over time."
      ],
      diagram: ascii(
        "Python app -> genai.Client() -> Gemini API -> model response"
      ),
      example: [
        "A prototype chatbot can use Gemini to answer questions, summarize notes, or describe diagrams without managing model hosting.",
        "The conceptual API flow is the same across many cloud LLM providers even if method names differ."
      ],
      codeTitle: "Calling the Gemini API from Python",
      code: py(
        "from google import genai",
        "",
        "client = genai.Client()",
        "response = client.models.generate_content(",
        '    model="gemini-2.5-flash",',
        '    contents="Explain supervised learning in three clear bullet points."',
        ")",
        "",
        "print(response.text)"
      ),
      codeExplanation: [
        "Line 1 imports the current Google GenAI SDK style documented in the quickstart.",
        "Line 3 creates a client that reads the Gemini API key from the environment.",
        "Lines 4-7 send a text generation request using a documented Gemini model id.",
        "Line 9 prints the text portion of the response."
      ],
      viva: [
        "Gemini API is Google's commercial GenAI interface.",
        "The Python SDK uses `from google import genai`.",
        "API keys are usually managed through Google AI Studio or cloud settings.",
        "Hosted APIs remove the burden of model serving."
      ],
      mistakes: [
        "Confusing local open-source model use with hosted commercial API use.",
        "Embedding the API key directly in shared notebooks.",
        "Ignoring per-project quotas."
      ],
      pitfalls: [
        "Pitfall: environment keys may conflict across projects. Mitigation: isolate environments and use per-project secrets.",
        "Pitfall: multimodal requests can cost more or hit different limits. Mitigation: check provider docs for modality-specific quotas."
      ],
      revision: [
        "Gemini API follows the same hosted-model idea.",
        "Initialize client, choose model, send contents, read text.",
        "Credential handling matters.",
        "Check quotas before scaling."
      ]
    },
    {
      title: "API Key Management",
      summary:
        "API keys are sensitive credentials and should be handled like passwords, not pasted casually into scripts and repositories.",
      intuition: [
        "An API key proves that requests belong to your account. If someone steals it, they can spend your quota or abuse your service under your name.",
        "So key management is both a security topic and a billing topic."
      ],
      definitions: [
        { term: "API Key", meaning: "A secret credential used to authenticate requests to an API." },
        { term: "Environment Variable", meaning: "A named value stored in the system environment and accessed by code at runtime." },
        { term: "Secret Rotation", meaning: "Replacing credentials periodically or after exposure." },
        { term: "Least Privilege", meaning: "Giving only the minimum access needed for a task." }
      ],
      theory: [
        "Commercial API docs generally recommend storing keys in environment variables, secret managers, or deployment platform settings rather than hard-coding them in source files.",
        "Good practice includes separate keys per environment, restricted access, periodic rotation, monitoring, and immediate revocation if a key leaks."
      ],
      math: [
        "Security risk increases with exposure surface: more copies, more machines, more users, more risk.",
        "Operationally, key isolation helps attribute usage and contain incidents."
      ],
      diagram: ascii(
        "Secret manager / env variable -> app process -> SDK client",
        "Never: secret typed directly into public source code"
      ),
      example: [
        "A student project on GitHub should never commit a live commercial API key. Even one accidental push can lead to unexpected charges.",
        "Separate development and production keys make debugging and billing cleaner."
      ],
      codeTitle: "Reading API keys securely from environment variables",
      code: py(
        "import os",
        "",
        'openai_key = os.getenv("OPENAI_API_KEY")',
        'gemini_key = os.getenv("GEMINI_API_KEY")',
        "",
        "if not openai_key:",
        '    raise ValueError("OPENAI_API_KEY is not set")',
        "",
        'print("OpenAI key loaded:", openai_key[:6] + "...")',
        'print("Gemini key present:", gemini_key is not None)'
      ),
      codeExplanation: [
        "Line 1 imports Python's environment variable interface.",
        "Lines 3-4 read two API keys from the operating system environment rather than storing them inside code.",
        "Lines 6-7 stop execution early if the OpenAI key is missing.",
        "Lines 9-10 print safe diagnostics without revealing the full secret."
      ],
      viva: [
        "API keys must be kept secret.",
        "Environment variables are a standard storage method.",
        "Rotate keys after exposure.",
        "Use separate keys for different apps or environments."
      ],
      mistakes: [
        "Pushing keys to Git repositories.",
        "Printing full secrets in logs.",
        "Reusing one shared key across many unrelated projects."
      ],
      pitfalls: [
        "Pitfall: keys leak through screenshots, notebooks, or stack traces. Mitigation: redact logs and avoid printing secrets.",
        "Pitfall: no rotation plan after compromise. Mitigation: support revoke-and-replace workflows from day one."
      ],
      revision: [
        "Treat API keys like passwords.",
        "Store in env vars or secret managers.",
        "Never commit them to source control.",
        "Rotate and revoke when needed."
      ]
    },
    {
      title: "Costs, Billing and Rate Limits",
      summary:
        "Commercial APIs are powerful, but cost and quota awareness are essential for sustainable use.",
      intuition: [
        "A small prompt sent once feels cheap, but a production app can make thousands of requests per day. That is why token accounting and rate-limit handling matter.",
        "Billing answers 'how much money will this cost?' while rate limits answer 'how fast and how often am I allowed to call the service?'"
      ],
      definitions: [
        { term: "Token", meaning: "A chunk of text used for model billing and context accounting." },
        { term: "Quota", meaning: "The allowed usage capacity under a plan or provider tier." },
        { term: "Rate Limit", meaning: "A cap on requests or token throughput within a time window." },
        { term: "Backoff", meaning: "Waiting progressively longer between retries after hitting a limit." }
      ],
      theory: [
        "Pricing models usually charge per input token and output token, sometimes with different rates for cached input, batch processing, or special tools. Exact numbers change, so production apps should always read the latest provider pricing pages.",
        "OpenAI model pages list per-model pricing and usage-tier rate limits. Google's Gemini docs describe free and paid tiers, higher rate limits for paid use, and active limits visible in AI Studio."
      ],
      math: [
        "Approximate cost = (input_tokens / 1_000_000) * input_price + (output_tokens / 1_000_000) * output_price.",
        "If requests exceed rate limits, the app should wait and retry rather than spam the API."
      ],
      diagram: ascii(
        "User traffic -> request volume -> token usage -> bill",
        "Too many requests too quickly -> rate limit -> retry with backoff"
      ),
      example: [
        "A chatbot that keeps full conversation history in every request may see costs grow quickly because old tokens are billed repeatedly.",
        "That is why summarization, caching, and prompt trimming reduce both latency and spend."
      ],
      codeTitle: "A simple token cost estimator with retry logic",
      code: py(
        "import time",
        "",
        "def estimate_cost(input_tokens, output_tokens, input_price_per_million, output_price_per_million):",
        "    return (input_tokens / 1_000_000) * input_price_per_million + (output_tokens / 1_000_000) * output_price_per_million",
        "",
        "estimated = estimate_cost(12000, 2500, 5.0, 30.0)",
        'print("Estimated cost:", round(estimated, 6))',
        "",
        "for attempt in range(3):",
        "    try:",
        '        print("API call attempt", attempt + 1)',
        "        if attempt < 2:",
        '            raise RuntimeError("Rate limit hit")',
        "        print(\"Call succeeded\")",
        "        break",
        "    except RuntimeError:",
        "        wait_seconds = 2 ** attempt",
        '        print("Backing off for", wait_seconds, "seconds")',
        "        time.sleep(wait_seconds)"
      ),
      codeExplanation: [
        "Lines 1-4 define a reusable cost calculator based on token counts and per-million-token prices.",
        "Lines 6-7 compute and print one estimated request cost using example rates.",
        "Lines 9-18 simulate rate-limit handling. The code retries after waiting longer each time, which is the core idea of exponential backoff."
      ],
      viva: [
        "Billing depends heavily on token usage.",
        "Input and output tokens may have different prices.",
        "Rate limits cap request speed or volume.",
        "Backoff is a standard retry strategy."
      ],
      mistakes: [
        "Ignoring output tokens and counting only prompts.",
        "Retrying immediately in a tight loop after rate-limit errors.",
        "Assuming prototype costs will stay small in production."
      ],
      pitfalls: [
        "Pitfall: long chat histories silently multiply spend. Mitigation: summarize, trim, or cache history.",
        "Pitfall: exact pricing changes over time. Mitigation: treat provider pricing pages as the source of truth before launch."
      ],
      revision: [
        "Cost is token-based.",
        "Rate limits are speed limits.",
        "Backoff prevents retry storms.",
        "Prompt size directly affects bill."
      ]
    },
    {
      title: "Word Embeddings via API",
      summary:
        "Hosted embedding APIs convert text into vectors without requiring you to run the embedding model locally.",
      intuition: [
        "Instead of generating text, an embedding endpoint returns a list of numbers that capture semantic meaning. Similar texts produce nearby vectors.",
        "These vectors power semantic search, clustering, recommendation, and RAG systems."
      ],
      definitions: [
        { term: "Embedding Endpoint", meaning: "An API route that returns vector representations instead of plain text generations." },
        { term: "Semantic Search", meaning: "Search based on meaning similarity rather than exact keyword overlap." },
        { term: "Vector Dimension", meaning: "The number of numeric components in an embedding." },
        { term: "Similarity Search", meaning: "Finding the nearest vectors to a query vector." }
      ],
      theory: [
        "Commercial APIs expose embedding models optimized for dense vector representation. These are useful when you need high-quality semantic retrieval without training local embedding models.",
        "Embeddings are usually stored in vector databases and compared using cosine similarity or related nearest-neighbor search methods."
      ],
      math: [
        "Embedding(text) -> vector in R^d.",
        "Cosine similarity(a, b) = (a . b) / (||a|| ||b||).",
        "Higher similarity means texts are closer in meaning."
      ],
      diagram: ascii(
        "Text -> embedding API -> dense vector -> vector database / similarity search"
      ),
      example: [
        "If a student asks 'What is overfitting?', a search system can retrieve notes about memorizing noise even if the exact same phrase does not appear in the stored document.",
        "That is the core power of embedding-based retrieval."
      ],
      codeTitle: "Creating embeddings with the OpenAI embeddings endpoint",
      code: py(
        "from openai import OpenAI",
        "",
        "client = OpenAI()",
        'texts = ["machine learning", "deep learning", "decision tree"]',
        "response = client.embeddings.create(",
        '    model="text-embedding-3-small",',
        "    input=texts,",
        ")",
        "",
        "for index, item in enumerate(response.data):",
        '    print(f"Text {index} embedding length:", len(item.embedding))'
      ),
      codeExplanation: [
        "Line 1 imports the official client.",
        "Line 3 creates the API client using the environment key.",
        "Line 4 defines three short input texts.",
        "Lines 5-8 call the embedding endpoint with a current embedding model id.",
        "Lines 10-11 iterate through the returned vectors and print their dimensionality."
      ],
      viva: [
        "Embeddings are vectors, not generated text.",
        "They are used for semantic retrieval and clustering.",
        "Cosine similarity is a standard comparison metric.",
        "Vector databases store and search these embeddings efficiently."
      ],
      mistakes: [
        "Expecting embeddings to look human-readable.",
        "Mixing vectors from different embedding models in one index without planning.",
        "Using raw Euclidean distance blindly without checking the model's intended similarity metric."
      ],
      pitfalls: [
        "Pitfall: re-embedding the same documents repeatedly wastes money. Mitigation: cache vectors and only update changed content.",
        "Pitfall: different embedding model upgrades can shift vector space. Mitigation: reindex consistently when changing embedding models."
      ],
      revision: [
        "Embedding endpoint returns vectors.",
        "Similar meaning -> nearby vectors.",
        "Used in semantic search and RAG.",
        "Store vectors in a searchable index."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-13",
  number: 13,
  title: "Prompt Engineering",
  overview:
    "Prompt engineering is the practical skill of shaping model behavior through clear instructions, examples, evaluation, and iteration.",
  focus: ["Prompt design", "Prompt styles", "Evaluation loop"],
  sections: [
    {
      title: "Prompt Design Principles",
      summary:
        "A strong prompt reduces ambiguity, sets constraints, and tells the model what a good answer should look like.",
      intuition: [
        "A weak prompt is like asking a vague exam question. A strong prompt states the task, audience, format, style, constraints, and sometimes context.",
        "The better the instruction, the less the model has to guess."
      ],
      definitions: [
        { term: "Instruction", meaning: "The task statement telling the model what to do." },
        { term: "Constraint", meaning: "A rule such as answer length, output format, or banned behavior." },
        { term: "Context", meaning: "Supporting information that helps the model answer correctly." },
        { term: "Output Format", meaning: "The structure requested for the answer, such as bullets, JSON, or steps." }
      ],
      theory: [
        "Good prompt design is usually explicit, role-aware, format-aware, and grounded in relevant context. It reduces randomness by limiting interpretation space.",
        "Typical principles are clarity, specificity, sufficiency of context, explicit formatting, and asking for the exact outcome you want rather than a vague proxy."
      ],
      math: [
        "Prompt quality is not a formal formula, but better task specification usually improves consistency and reduces variance in outputs.",
        "In practical evaluation, prompt revisions can be compared by downstream accuracy, rubric score, latency, or user satisfaction."
      ],
      diagram: ascii(
        "Weak prompt:  'Tell me about ML'",
        "Strong prompt: 'Explain supervised learning for a beginner in 5 bullet points with one real-world example'"
      ),
      example: [
        "A student asking 'Explain neural networks' may get a broad answer. Asking 'Explain neural networks for viva prep with one formula, one analogy, and two common mistakes' produces a more useful response.",
        "Prompt engineering is therefore interface design for model behavior."
      ],
      codeTitle: "Building a structured prompt template",
      code: py(
        "def build_prompt(topic, audience, format_style, constraints):",
        '    return f"""You are an expert tutor.\\nTopic: {topic}\\nAudience: {audience}\\nFormat: {format_style}\\nConstraints: {constraints}\\nProvide a clear and exam-focused answer."""',
        "",
        "prompt = build_prompt(",
        '    topic="Bias-variance tradeoff",',
        '    audience="First-year ML student",',
        '    format_style="5 bullet points plus one real-world example",',
        '    constraints="Use simple language and avoid jargon without explanation"',
        ")",
        "",
        "print(prompt)"
      ),
      codeExplanation: [
        "Lines 1-2 define a reusable prompt builder that enforces topic, audience, output format, and constraints.",
        "Lines 4-9 fill the template with one specific teaching task.",
        "Line 11 prints the final prompt so it can be sent to an LLM API."
      ],
      viva: [
        "Clarity and specificity improve prompt quality.",
        "Audience and format should be stated explicitly.",
        "Constraints reduce ambiguity.",
        "Prompt engineering is iterative, not one-shot magic."
      ],
      mistakes: [
        "Writing vague prompts and blaming the model for guessing.",
        "Forgetting to specify output structure.",
        "Asking for advanced language when the audience is beginner-level."
      ],
      pitfalls: [
        "Pitfall: adding too many conflicting instructions confuses the model. Mitigation: prioritize and simplify requirements.",
        "Pitfall: context overload buries the true task. Mitigation: keep only relevant context and separate instructions from raw data."
      ],
      revision: [
        "Good prompts are clear, specific, and constrained.",
        "State the audience.",
        "State the format.",
        "Reduce ambiguity before evaluation."
      ]
    },
    {
      title: "Prompt Types: Zero-Shot, One-Shot, Few-Shot, Chain-of-Thought, Role Prompting",
      summary:
        "Different prompt styles provide different amounts of guidance to the model.",
      intuition: [
        "Zero-shot gives only the task. One-shot adds one example. Few-shot adds several examples. Role prompting sets the model's persona or mode. Chain-of-thought asks for stepwise reasoning.",
        "The more carefully chosen examples you provide, the easier it is for the model to infer the pattern you want."
      ],
      definitions: [
        { term: "Zero-Shot", meaning: "Prompting without examples, using only instructions." },
        { term: "One-Shot", meaning: "Prompting with exactly one example." },
        { term: "Few-Shot", meaning: "Prompting with several examples to show the desired pattern." },
        { term: "Role Prompting", meaning: "Assigning a role such as teacher, reviewer, or analyst to shape tone and priorities." }
      ],
      theory: [
        "Zero-shot is simple and fast, but performance may vary more. Few-shot prompting improves consistency when the task format is unusual or the desired behavior is subtle.",
        "Chain-of-thought prompting can improve reasoning quality in some tasks because it encourages explicit intermediate steps, though the right prompting pattern depends on the model and safety constraints."
      ],
      math: [
        "There is no single universal best prompt type. Performance depends on task distribution, model capability, and evaluation metric.",
        "Few-shot prompting effectively conditions the model on a small in-context task specification."
      ],
      diagram: ascii(
        "Zero-shot: instruction only",
        "One-shot: instruction + 1 example",
        "Few-shot: instruction + several examples",
        "Role prompt: instruction + persona",
        "Chain-of-thought: instruction + stepwise reasoning style"
      ),
      example: [
        "For sentiment classification, a few-shot prompt showing how to label positive and negative samples often improves consistency over a vague zero-shot instruction.",
        "For tutoring, role prompting can ask the model to behave like a patient viva examiner."
      ],
      codeTitle: "Constructing different prompt styles",
      code: py(
        "prompt_variants = {",
        '    "zero_shot": "Classify the sentiment of: \'This lecture was extremely helpful.\'",',
        "    \"one_shot\": \"Example: Text='I hate delays' -> Negative\\nNow classify: Text='This lecture was extremely helpful'\",",
        "    \"few_shot\": \"Example: Text='I hate delays' -> Negative\\nExample: Text='I enjoyed the session' -> Positive\\nNow classify: Text='This lecture was extremely helpful'\",",
        "    \"role_prompt\": \"You are a strict sentiment analyst. Classify the sentiment of: 'This lecture was extremely helpful.'\",",
        '    "chain_of_thought": "Classify the sentiment of: \'This lecture was extremely helpful.\' Think step by step and then give the final label."',
        "}",
        "",
        "for name, prompt in prompt_variants.items():",
        '    print(f"\\n{name.upper()} PROMPT\\n{prompt}")'
      ),
      codeExplanation: [
        "Lines 1-7 create five prompt variants for the same sentiment task.",
        "Each variant demonstrates a different prompt engineering strategy.",
        "Lines 9-10 print every prompt so you can compare how the task framing changes even when the underlying goal stays the same."
      ],
      viva: [
        "Zero-shot uses no examples.",
        "Few-shot shows the desired pattern through examples.",
        "Role prompting influences style and priorities.",
        "Chain-of-thought encourages intermediate reasoning steps."
      ],
      mistakes: [
        "Using too many low-quality examples in few-shot prompts.",
        "Giving examples that contradict the final instruction.",
        "Assuming one prompt style is universally best."
      ],
      pitfalls: [
        "Pitfall: long few-shot prompts increase cost and latency. Mitigation: keep examples small and representative.",
        "Pitfall: badly chosen examples bias outputs toward wrong patterns. Mitigation: curate balanced, task-relevant demonstrations."
      ],
      revision: [
        "Know all five prompt styles.",
        "Examples can shape behavior strongly.",
        "Role affects tone.",
        "Prompt style should match task difficulty."
      ]
    },
    {
      title: "Evaluating LLM Responses",
      summary:
        "Prompt quality must be measured, not guessed, using rubrics, test cases, and failure analysis.",
      intuition: [
        "A prompt that sounds good in one demo may fail on harder inputs. Evaluation means checking consistency, correctness, formatting, safety, and usefulness across many cases.",
        "Without evaluation, prompt engineering becomes opinion instead of engineering."
      ],
      definitions: [
        { term: "Rubric", meaning: "A scoring guide used to judge outputs on specific criteria." },
        { term: "Test Set", meaning: "A collection of inputs used to compare prompt or model performance." },
        { term: "Failure Case", meaning: "An example where the output does not meet expectations." },
        { term: "Ground Truth", meaning: "A trusted reference answer or label used for evaluation." }
      ],
      theory: [
        "Evaluation can be manual, automated, or hybrid. Common criteria include factual accuracy, task completion, format compliance, latency, toxicity, and user satisfaction.",
        "In applied prompt work, you should define what 'good' means before iterating. Otherwise prompt tweaks become arbitrary."
      ],
      math: [
        "A simple evaluation score can be a weighted combination of correctness, format, and safety.",
        "Example: final_score = 0.5 * correctness + 0.3 * format + 0.2 * safety."
      ],
      diagram: ascii(
        "Prompt version A/B -> test cases -> score each output -> compare results -> refine"
      ),
      example: [
        "Two prompts for summarization may both look fine on one paragraph, but one may fail badly on longer technical passages or ignore requested bullet formatting.",
        "That is why evaluation should use multiple representative cases."
      ],
      codeTitle: "A tiny rubric-based evaluator",
      code: py(
        "def evaluate_response(response, required_keywords, max_words):",
        "    words = response.split()",
        "    keyword_score = sum(keyword.lower() in response.lower() for keyword in required_keywords) / len(required_keywords)",
        "    format_score = 1.0 if len(words) <= max_words else 0.0",
        "    final_score = 0.7 * keyword_score + 0.3 * format_score",
        "    return round(final_score, 4)",
        "",
        'response = "Bias-variance tradeoff balances underfitting and overfitting in machine learning."',
        'score = evaluate_response(response, ["bias", "variance", "overfitting"], max_words=20)',
        'print("Evaluation score:", score)'
      ),
      codeExplanation: [
        "Lines 1-6 define a tiny evaluator that rewards required keyword coverage and length compliance.",
        "Line 8 creates one candidate response.",
        "Line 9 scores it against a small rubric.",
        "Line 10 prints the final numeric score."
      ],
      viva: [
        "Prompt engineering requires evaluation loops.",
        "Rubrics make quality measurable.",
        "Multiple test cases are better than one demo.",
        "Correctness, format, and safety can all be evaluated."
      ],
      mistakes: [
        "Declaring success after one nice-looking output.",
        "Using vague evaluation language like 'seems good'.",
        "Ignoring failure cases during iteration."
      ],
      pitfalls: [
        "Pitfall: automated metrics miss nuance. Mitigation: combine automated scoring with human review.",
        "Pitfall: evaluation set does not reflect real user inputs. Mitigation: build test cases from actual usage scenarios."
      ],
      revision: [
        "Evaluate prompts systematically.",
        "Use rubrics and test cases.",
        "Track failure patterns.",
        "Engineering needs measurement."
      ]
    },
    {
      title: "Prompt Refinement Strategies",
      summary:
        "Prompt refinement means iteratively improving prompts by analyzing failure modes and adjusting structure, context, examples, or constraints.",
      intuition: [
        "When a prompt fails, do not randomly rewrite it. First ask why it failed: missing context, vague task, wrong format, no examples, or weak grounding?",
        "Each failure suggests a targeted refinement."
      ],
      definitions: [
        { term: "Iteration", meaning: "Repeating a design-evaluate-improve cycle." },
        { term: "Failure Mode", meaning: "A recurring pattern of mistakes made by the system." },
        { term: "Ablation", meaning: "Removing or changing one prompt component at a time to see its effect." },
        { term: "Prompt Versioning", meaning: "Tracking prompt changes so improvements can be compared and reproduced." }
      ],
      theory: [
        "Common refinement moves include adding clearer instructions, enforcing structure, reducing ambiguity, adding examples, adding retrieval context, and splitting one prompt into multiple stages.",
        "Version control for prompts is important because small wording changes can alter behavior significantly."
      ],
      math: [
        "Refinement can be viewed as local search over prompt space guided by evaluation scores and qualitative error analysis.",
        "Good iteration changes one or a few variables at a time so cause and effect remain visible."
      ],
      diagram: ascii(
        "Prompt v1 -> evaluate -> identify failure -> refine -> Prompt v2 -> re-evaluate"
      ),
      example: [
        "If a model keeps returning long paragraphs instead of bullet points, add explicit output format constraints and a short example.",
        "If answers are vague, add context or demand concrete examples."
      ],
      codeTitle: "A simple prompt refinement loop",
      code: py(
        "prompt_versions = [",
        '    "Explain overfitting.",',
        '    "Explain overfitting in 4 bullet points for a beginner.",',
        '    "Explain overfitting in 4 bullet points for a beginner. Include one real-world example and one prevention method."',
        "]",
        "",
        "for index, prompt in enumerate(prompt_versions, start=1):",
        '    print(f"Version {index}: {prompt}")'
      ),
      codeExplanation: [
        "Lines 1-5 create three prompt versions with increasing specificity.",
        "Lines 7-8 print each version so the refinement path becomes visible from vague to precise.",
        "In practice, each version would be tested on the same evaluation set before accepting the change."
      ],
      viva: [
        "Refinement is an iterative loop.",
        "Use failure analysis, not random editing.",
        "Version prompts systematically.",
        "Change small things and measure impact."
      ],
      mistakes: [
        "Changing many prompt parts at once so improvement cause becomes unclear.",
        "Dropping working constraints while trying to fix unrelated issues.",
        "Refining without a stable evaluation set."
      ],
      pitfalls: [
        "Pitfall: prompt becomes too long and expensive. Mitigation: keep only the constraints that truly help.",
        "Pitfall: overfitting the prompt to the test set. Mitigation: validate on fresh examples too."
      ],
      revision: [
        "Refine by diagnosing failures.",
        "Add clarity, context, examples, or structure.",
        "Track prompt versions.",
        "Re-evaluate after every meaningful change."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-14",
  number: 14,
  title: "Fine-Tuning",
  overview:
    "Fine-tuning adapts a base model to a narrower task or style using additional training data. This lecture explains when it is useful, how it differs from prompting, and how instruction data should be prepared.",
  focus: ["Model adaptation", "Instruction tuning", "Data quality"],
  sections: [
    {
      title: "Fine-Tuning vs Prompting",
      summary:
        "Prompting changes model behavior at inference time, while fine-tuning changes the model itself through additional training.",
      intuition: [
        "Prompting is like giving better instructions to the same student. Fine-tuning is like retraining the student on a specialized curriculum so the behavior changes more deeply.",
        "Prompting is faster and cheaper to start with. Fine-tuning is heavier but can create more consistent behavior for repeated tasks."
      ],
      definitions: [
        { term: "Prompting", meaning: "Changing model behavior by changing the input instruction or context at runtime." },
        { term: "Fine-Tuning", meaning: "Further training a pretrained model on task-specific data." },
        { term: "Base Model", meaning: "The original pretrained model before specialization." },
        { term: "Inference", meaning: "Using a trained model to produce outputs on new inputs." }
      ],
      theory: [
        "Prompting is often the first choice because it is quick, flexible, and does not require building a labeled training set. It works especially well when the task is broad or changes often.",
        "Fine-tuning is considered when you need persistent style control, domain adaptation, structured output consistency, or lower prompt length for repeated high-volume use."
      ],
      math: [
        "Prompting changes x, the input context.",
        "Fine-tuning changes theta, the model parameters learned during training.",
        "So prompting is an inference-time strategy, while fine-tuning is a training-time strategy."
      ],
      diagram: ascii(
        "Prompting: same model + better prompt -> better output",
        "Fine-tuning: base model + training data -> adapted model -> output"
      ),
      example: [
        "If you need a one-time structured explanation, prompting is enough. If you need thousands of outputs in a consistent legal or medical style with special jargon, fine-tuning may help.",
        "In viva, always mention cost and data collection as major differences."
      ],
      codeTitle: "A small decision helper for prompting vs fine-tuning",
      code: py(
        "def choose_strategy(repetition, format_strictness, labeled_data_available):",
        "    if repetition > 1000 and format_strictness == 'high' and labeled_data_available:",
        '        return "Consider fine-tuning"',
        '    return "Start with prompting and retrieval"',
        "",
        "decision = choose_strategy(",
        "    repetition=5000,",
        "    format_strictness='high',",
        "    labeled_data_available=True",
        ")",
        "print(decision)"
      ),
      codeExplanation: [
        "Line 1 defines a simple strategy selector based on repeated volume, output strictness, and the presence of labeled data.",
        "Lines 2-3 prefer fine-tuning only when the repeated use case is large and the requirements are strict.",
        "Lines 5-10 pass one example scenario and print the recommendation."
      ],
      viva: [
        "Prompting changes inputs; fine-tuning changes model parameters.",
        "Prompting is faster to start.",
        "Fine-tuning needs data and more effort.",
        "Use fine-tuning for consistency, specialization, or scale."
      ],
      mistakes: [
        "Jumping to fine-tuning before trying strong prompts and retrieval.",
        "Thinking fine-tuning automatically updates factual knowledge better than RAG.",
        "Ignoring the cost of dataset preparation."
      ],
      pitfalls: [
        "Pitfall: fine-tuning on narrow data reduces general behavior. Mitigation: validate on both in-domain and broader cases.",
        "Pitfall: prompt-only systems become too expensive with long repeated instructions. Mitigation: evaluate fine-tuning when prompt overhead dominates."
      ],
      revision: [
        "Prompting = runtime control.",
        "Fine-tuning = model adaptation.",
        "Start with prompting first in many cases.",
        "Fine-tuning needs quality data."
      ]
    },
    {
      title: "Situations for Fine-Tuning",
      summary:
        "Fine-tuning is justified when repeated, domain-specific, or format-critical behavior cannot be achieved cheaply with prompting alone.",
      intuition: [
        "If you ask the model to follow the same special instructions in every request, you are paying for repeated control. Fine-tuning can bake some of that behavior into the model.",
        "It is most useful when outputs must look consistently similar or when domain terminology is highly specialized."
      ],
      definitions: [
        { term: "Domain Adaptation", meaning: "Specializing a model for a particular field such as law, medicine, or finance." },
        { term: "Style Consistency", meaning: "Producing outputs in a stable tone, structure, or schema across many requests." },
        { term: "Structured Output", meaning: "Output that must follow a strict template, JSON schema, or machine-readable form." },
        { term: "Task Distribution", meaning: "The real pattern of inputs your application receives over time." }
      ],
      theory: [
        "Good use cases for fine-tuning include repeated classification tasks, domain-specific formatting, narrow jargon-heavy writing, and lower-latency repeated workflows where huge prompts become inefficient.",
        "Bad use cases include trying to fix missing real-time knowledge, compensate for poor retrieval, or solve tasks with too little clean training data."
      ],
      math: [
        "The decision is economic as much as technical: compare data-preparation cost + training cost against repeated prompt cost + output inconsistency cost.",
        "If the expected usage volume is large, amortizing fine-tuning cost can make sense."
      ],
      diagram: ascii(
        "Need current facts? -> prefer RAG",
        "Need stable style/format on repeated tasks? -> consider fine-tuning"
      ),
      example: [
        "A customer support app that must always output one strict JSON structure may benefit from fine-tuning. A news assistant that needs today's information should rely on retrieval, not just tuning.",
        "This distinction is a common MCQ theme."
      ],
      codeTitle: "Scoring whether a use case is fine-tuning friendly",
      code: py(
        "use_case = {",
        '    "high_volume": True,',
        '    "strict_format": True,',
        '    "needs_live_knowledge": False,',
        '    "good_training_data": True',
        "}",
        "",
        "score = 0",
        "score += 1 if use_case['high_volume'] else 0",
        "score += 1 if use_case['strict_format'] else 0",
        "score += 1 if use_case['good_training_data'] else 0",
        "score -= 1 if use_case['needs_live_knowledge'] else 0",
        "",
        'print("Fine-tuning suitability score:", score)',
        'print("Recommendation:", "Fine-tune candidate" if score >= 2 else "Prefer prompting/RAG")'
      ),
      codeExplanation: [
        "Lines 1-6 define a simple use-case profile.",
        "Lines 8-11 add or subtract points based on common fine-tuning suitability signals.",
        "Lines 13-14 print both the numeric score and a simple recommendation."
      ],
      viva: [
        "Fine-tuning suits repeated, narrow, format-sensitive tasks.",
        "It is not the main fix for live or changing knowledge.",
        "Good training data is essential.",
        "Volume matters in the business case."
      ],
      mistakes: [
        "Using fine-tuning to solve real-time freshness problems.",
        "Ignoring whether enough good examples actually exist.",
        "Fine-tuning for one rare edge case."
      ],
      pitfalls: [
        "Pitfall: training data contains outdated procedures. Mitigation: refresh datasets and keep retrieval for time-sensitive facts.",
        "Pitfall: the use case changes often. Mitigation: prefer prompting if requirements are still unstable."
      ],
      revision: [
        "Fine-tune when behavior is repeated and stable.",
        "Do not fine-tune for live facts alone.",
        "Need good data and enough volume.",
        "Compare cost against repeated prompt overhead."
      ]
    },
    {
      title: "Instruction-Tuning",
      summary:
        "Instruction-tuning teaches a model to follow human instructions better by training on prompt-response pairs.",
      intuition: [
        "A raw pretrained model has seen a lot of text, but that does not automatically mean it follows task instructions well. Instruction-tuning shows the model many examples of requests and desired helpful responses.",
        "This is why tuned assistant models feel more aligned with user intent than plain base models."
      ],
      definitions: [
        { term: "Instruction-Tuning", meaning: "Fine-tuning on instruction-response pairs so the model follows tasks more helpfully." },
        { term: "Supervised Fine-Tuning", meaning: "Training using curated input-output examples with target responses." },
        { term: "Alignment", meaning: "Shaping model behavior toward useful, safe, and intended responses." },
        { term: "Schema", meaning: "The expected structure of training examples." }
      ],
      theory: [
        "Instruction-tuning datasets often contain user instructions, optional context, and ideal assistant responses. Diversity matters because the model should generalize to many wording styles and task types.",
        "High-quality examples are more valuable than huge amounts of noisy examples. In exam language: garbage instruction data leads to garbage aligned behavior."
      ],
      math: [
        "The training objective still predicts the target response tokens, but now the condition includes instruction context.",
        "Loss is minimized over the desired assistant outputs for many instruction pairs."
      ],
      diagram: ascii(
        "Instruction + context -> desired response",
        "repeat over many examples -> assistant-style tuned model"
      ),
      example: [
        "An educational assistant can be instruction-tuned on examples that explain concepts in simple language, provide bullet points, and always end with revision notes.",
        "That behavior then becomes more native to the model."
      ],
      codeTitle: "Creating an instruction-tuning JSONL file",
      code: py(
        "import json",
        "",
        "examples = [",
        "    {",
        '        "messages": [',
        '            {"role": "user", "content": "Explain overfitting in simple words."},',
        '            {"role": "assistant", "content": "Overfitting happens when a model memorizes training noise and performs poorly on new data."}',
        "        ]",
        "    },",
        "    {",
        '        "messages": [',
        '            {"role": "user", "content": "Define precision and recall."},',
        '            {"role": "assistant", "content": "Precision measures how many predicted positives are correct, while recall measures how many actual positives are found."}',
        "        ]",
        "    }",
        "]",
        "",
        'with open("instruction_tuning_data.jsonl", "w", encoding="utf-8") as file:',
        "    for example in examples:",
        "        file.write(json.dumps(example) + \"\\n\")",
        "",
        'print("Saved instruction_tuning_data.jsonl")'
      ),
      codeExplanation: [
        "Line 1 imports JSON handling.",
        "Lines 3-15 create two conversation-style training examples, each containing a user message and the target assistant response.",
        "Lines 17-19 write those examples in JSONL format, one per line, which is a common training-data layout.",
        "Line 21 confirms that the file was saved."
      ],
      viva: [
        "Instruction-tuning uses prompt-response examples.",
        "It improves task following and assistant behavior.",
        "Data quality matters more than noisy quantity.",
        "JSONL is a common format for training examples."
      ],
      mistakes: [
        "Collecting inconsistent response styles in one dataset.",
        "Mixing weak and strong answers without curation.",
        "Assuming instruction-tuning alone guarantees factual correctness."
      ],
      pitfalls: [
        "Pitfall: narrow instruction examples reduce generalization. Mitigation: include diverse but consistent tasks.",
        "Pitfall: sensitive data enters the tuning corpus. Mitigation: scrub private information before training."
      ],
      revision: [
        "Instruction-tuning = supervised prompt-response training.",
        "Teaches helpful task following.",
        "Need clean consistent examples.",
        "Store examples in structured format."
      ]
    },
    {
      title: "Knowledge Sourcing",
      summary:
        "Knowledge sourcing asks where the information used for tuning or system behavior should come from and how trustworthy that information is.",
      intuition: [
        "A model cannot become more reliable than the knowledge you feed into it. If the source material is outdated, biased, or contradictory, the tuned system will inherit those problems.",
        "So before training, we must decide what documents, answers, or examples are worth trusting."
      ],
      definitions: [
        { term: "Source of Truth", meaning: "The most trusted reference material for a domain." },
        { term: "Curation", meaning: "Selecting, cleaning, and validating data before using it." },
        { term: "Provenance", meaning: "Tracking where each training example came from." },
        { term: "Coverage", meaning: "How well the data represents the range of real tasks and topics." }
      ],
      theory: [
        "Good knowledge sourcing prioritizes authoritative, current, representative, and legally usable content. In many cases, retrieval over trusted documents is safer than baking volatile knowledge into a fine-tuned model.",
        "For tuning datasets, provenance and versioning matter because you may later need to explain or remove specific source material."
      ],
      math: [
        "Data utility depends on quality, coverage, freshness, and alignment with the target task distribution.",
        "Noisy or contradictory sources reduce the signal-to-noise ratio of training examples."
      ],
      diagram: ascii(
        "Raw sources -> curation -> verified dataset -> tuning / retrieval pipeline"
      ),
      example: [
        "For a university help bot, the source of truth should be official policy documents, not random student forum comments. For course tutoring, verified lecture notes and instructor-approved material are safer sources.",
        "This source-choice logic appears often in viva discussions."
      ],
      codeTitle: "Simple source curation workflow",
      code: py(
        "import pandas as pd",
        "",
        "sources = pd.DataFrame({",
        '    "document": ["official_policy.pdf", "student_forum_post.txt", "course_notes.md"],',
        '    "authority_score": [10, 3, 8],',
        '    "freshness_score": [9, 5, 7]',
        "})",
        "",
        "sources['final_score'] = 0.6 * sources['authority_score'] + 0.4 * sources['freshness_score']",
        "trusted_sources = sources.sort_values('final_score', ascending=False)",
        "print(trusted_sources)"
      ),
      codeExplanation: [
        "Line 1 imports Pandas.",
        "Lines 3-7 create a tiny table of candidate knowledge sources and rate them by authority and freshness.",
        "Line 9 computes a weighted curation score.",
        "Line 10 sorts the sources so the most trustworthy content rises to the top.",
        "Line 11 prints the ranked source list."
      ],
      viva: [
        "Source quality strongly affects tuned model quality.",
        "Authority, freshness, and coverage matter.",
        "RAG is often better for changing knowledge.",
        "Track provenance for auditability."
      ],
      mistakes: [
        "Using internet text blindly as trusted ground truth.",
        "Ignoring whether data is outdated.",
        "Mixing conflicting sources without curation."
      ],
      pitfalls: [
        "Pitfall: fine-tuned knowledge becomes stale. Mitigation: keep volatile information in retrieval systems instead of only in training data.",
        "Pitfall: source contamination causes policy or legal issues. Mitigation: document licensing and data provenance carefully."
      ],
      revision: [
        "Trusted sources first.",
        "Curation matters before tuning.",
        "Fresh facts often belong in RAG.",
        "Track provenance and versioning."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-15",
  number: 15,
  title: "Managing State in Chatbots",
  overview:
    "Chatbots feel intelligent only if they remember the right things, forget the right things, and send the right context back to the model. This lecture focuses on conversation state design.",
  focus: ["Memory", "Multi-turn flow", "Context budgeting"],
  sections: [
    {
      title: "Memory Challenges in Chatbots",
      summary:
        "Chatbots cannot keep everything forever, so memory design must balance relevance, cost, and privacy.",
      intuition: [
        "Every new message adds context. If we send the full conversation every time, cost and latency grow. If we send too little, the bot forgets important details.",
        "Memory is therefore not just storage; it is selective context management."
      ],
      definitions: [
        { term: "State", meaning: "The information a chatbot carries across turns." },
        { term: "Short-Term Memory", meaning: "Recent conversation context used directly in the next response." },
        { term: "Long-Term Memory", meaning: "Important persistent facts stored beyond the immediate window." },
        { term: "Token Budget", meaning: "The maximum amount of context that can be sent economically or technically in one request." }
      ],
      theory: [
        "Chatbot memory challenges include limited context windows, repeated token cost, irrelevant old messages, privacy concerns, and ambiguity about what should persist between sessions.",
        "A strong design often separates recent conversational context from durable user facts such as preferences, goals, or account state."
      ],
      math: [
        "Total prompt size grows approximately with the sum of message token counts kept in memory.",
        "Memory policy must optimize utility per token rather than storing everything blindly."
      ],
      diagram: ascii(
        "User turn -> decide what to keep -> short-term buffer + long-term facts -> next model call"
      ),
      example: [
        "A study bot should remember that the user is revising ML notes and prefers beginner-friendly explanations, but it may not need every past greeting or repeated thanks.",
        "Selective memory improves both relevance and cost."
      ],
      codeTitle: "A tiny conversation memory buffer",
      code: py(
        "from collections import deque",
        "",
        "memory = deque(maxlen=4)",
        "turns = [",
        '    "User: Explain overfitting",',
        '    "Bot: Overfitting means memorizing noise.",',
        '    "User: Give one example",',
        '    "Bot: A deep tree that fits every training point."',
        "]",
        "",
        "for turn in turns:",
        "    memory.append(turn)",
        "",
        "print(list(memory))"
      ),
      codeExplanation: [
        "Line 1 imports a double-ended queue.",
        "Line 3 creates a short memory buffer that keeps only the latest four turns.",
        "Lines 4-9 define a small chat history.",
        "Lines 11-12 add each turn into memory.",
        "Line 14 prints the active memory buffer that would be available for the next reply."
      ],
      viva: [
        "Chatbot memory is constrained by context and cost.",
        "Short-term and long-term memory serve different roles.",
        "Keeping everything is usually inefficient.",
        "Relevant context is better than maximum context."
      ],
      mistakes: [
        "Sending the entire chat log forever.",
        "Forgetting privacy when storing user memory.",
        "Treating all past turns as equally important."
      ],
      pitfalls: [
        "Pitfall: irrelevant memory distracts the model. Mitigation: summarize or drop stale turns.",
        "Pitfall: storing sensitive facts without policy. Mitigation: classify, minimize, and secure memory data."
      ],
      revision: [
        "Memory must be selective.",
        "Recent context and durable facts differ.",
        "Token budget matters.",
        "Privacy matters too."
      ]
    },
    {
      title: "Multi-Turn Conversation Strategies",
      summary:
        "A multi-turn chatbot needs a strategy for clarifying, recalling, and progressing the conversation across turns.",
      intuition: [
        "Good chatbots do not answer each message in isolation. They track the current task, unresolved questions, and user intent changes.",
        "The simplest strategy is a sliding window, but smarter systems also summarize old context and maintain explicit task state."
      ],
      definitions: [
        { term: "Sliding Window", meaning: "Keeping only the most recent messages in the active prompt." },
        { term: "Summary Memory", meaning: "A condensed version of older conversation turns." },
        { term: "Intent", meaning: "What the user is trying to achieve in the conversation." },
        { term: "Dialogue State", meaning: "Structured information about the conversation's current goal and status." }
      ],
      theory: [
        "Common multi-turn strategies include recent-window memory, summary memory, tool state, user profile memory, and explicit task-state machines. The right mix depends on application complexity.",
        "Clarification turns are valuable when the bot lacks necessary information. They prevent confident but wrong responses."
      ],
      math: [
        "A good state strategy maximizes answer relevance subject to token and latency constraints.",
        "Summaries act as compressed sufficient statistics of older dialogue."
      ],
      diagram: ascii(
        "Recent turns + summary of older turns + task state -> next prompt"
      ),
      example: [
        "In a tutoring bot, the current topic, difficulty level, and unanswered doubts should remain visible, while small social turns can be summarized away.",
        "This gives the model continuity without wasting space."
      ],
      codeTitle: "Combining recent turns with summary memory",
      code: py(
        "recent_turns = [",
        '    "User: Revise logistic regression.",',
        '    "Bot: Sure. It predicts class probability using sigmoid.",',
        '    "User: Also explain assumptions."',
        "]",
        'older_summary = "Earlier the user asked for beginner-level ML explanations and short viva points."',
        "",
        "prompt_context = {",
        '    "summary": older_summary,',
        '    "recent_turns": recent_turns,',
        '    "current_goal": "Explain logistic regression assumptions simply"',
        "}",
        "",
        "print(prompt_context)"
      ),
      codeExplanation: [
        "Lines 1-5 keep only the latest turns explicitly.",
        "Line 6 stores a compact summary of older context.",
        "Lines 8-12 build a single context object containing summary, recent turns, and the current task goal.",
        "Line 14 prints the structured conversation state."
      ],
      viva: [
        "Recent-window memory is simple but limited.",
        "Summary memory compresses older dialogue.",
        "Task state helps preserve the goal across turns.",
        "Clarification is a valid strategy, not a failure."
      ],
      mistakes: [
        "Using only recent turns when the task spans a long conversation.",
        "Summarizing away key user preferences.",
        "Ignoring conversation goal changes."
      ],
      pitfalls: [
        "Pitfall: poor summaries distort meaning. Mitigation: regenerate summaries carefully and keep key facts in structured memory.",
        "Pitfall: state becomes stale after topic switch. Mitigation: reset or branch state when intent changes significantly."
      ],
      revision: [
        "Use recent turns plus summary when needed.",
        "Track the active goal explicitly.",
        "Ask clarification questions when context is insufficient.",
        "Not all turns deserve equal weight."
      ]
    },
    {
      title: "Context Management",
      summary:
        "Context management decides what goes into each model call so the chatbot stays relevant and affordable.",
      intuition: [
        "Think of the prompt as a suitcase with limited space. You cannot pack everything, so you choose the items most useful for the immediate trip.",
        "Context management is that packing decision for every user turn."
      ],
      definitions: [
        { term: "Context Window", meaning: "The amount of text or tokens the model can process in one request." },
        { term: "Truncation", meaning: "Cutting off older or less relevant content when space runs out." },
        { term: "Retrieval", meaning: "Fetching external information relevant to the current user query." },
        { term: "Relevance Ranking", meaning: "Scoring context items by usefulness for the current task." }
      ],
      theory: [
        "Good context management mixes recent dialogue, task state, retrieved knowledge, and system instructions without exceeding budget. Relevance is more important than raw quantity.",
        "A strong design often uses retrieval for facts, summaries for history, and structured fields for preferences or tool results."
      ],
      math: [
        "If estimated_tokens(context) > budget, trim or summarize until estimated_tokens <= budget.",
        "The optimization goal is to maximize relevance under a token constraint."
      ],
      diagram: ascii(
        "Candidate context -> rank by relevance -> fit into token budget -> send to model"
      ),
      example: [
        "If the user asks about cross-validation, retrieved textbook notes about cross-validation are more relevant than ten old chat turns about neural networks.",
        "That is why retrieval and memory should work together rather than compete."
      ],
      codeTitle: "Selecting context under a token budget",
      code: py(
        "items = [",
        '    ("recent_turn_1", 40),',
        '    ("recent_turn_2", 55),',
        '    ("retrieved_note", 120),',
        '    ("user_preference", 20),',
        '    ("old_small_talk", 35)',
        "]",
        "budget = 180",
        "selected = []",
        "used = 0",
        "",
        "for name, token_cost in items:",
        "    if used + token_cost <= budget:",
        "        selected.append(name)",
        "        used += token_cost",
        "",
        'print("Selected context:", selected)',
        'print("Tokens used:", used)'
      ),
      codeExplanation: [
        "Lines 1-6 define candidate context items and their estimated token costs.",
        "Line 7 sets the total budget.",
        "Lines 8-15 greedily add items until the budget is full.",
        "Lines 17-18 print which context pieces fit into the request."
      ],
      viva: [
        "Context window is limited.",
        "Relevance beats quantity.",
        "Truncate, summarize, or retrieve as needed.",
        "Context management is a token-budget problem."
      ],
      mistakes: [
        "Packing prompts with irrelevant history.",
        "Ignoring retrieved knowledge when answering factual questions.",
        "Using raw token length as the only relevance signal."
      ],
      pitfalls: [
        "Pitfall: greedy context packing may skip more valuable later items. Mitigation: rank by relevance before packing.",
        "Pitfall: summarization may erase legal or medical nuance. Mitigation: keep critical evidence verbatim when stakes are high."
      ],
      revision: [
        "Choose context intentionally.",
        "Stay within budget.",
        "Use retrieval for facts.",
        "Summaries help compress older history."
      ]
    },
    {
      title: "Passing Conversation History",
      summary:
        "Conversation history must be formatted and passed back to the model in a structured way so the next reply uses prior context correctly.",
      intuition: [
        "The model does not truly remember previous turns unless you send them again or store them in another memory mechanism. Passing history is how you recreate continuity at each request.",
        "Badly formatted history can confuse the model about who said what."
      ],
      definitions: [
        { term: "Message Role", meaning: "The speaker label such as system, user, or assistant." },
        { term: "Conversation History", meaning: "The ordered list of prior messages used to maintain continuity." },
        { term: "Serialization", meaning: "Converting structured state into a format suitable for API transmission." },
        { term: "Turn", meaning: "One message from one participant in a conversation." }
      ],
      theory: [
        "History is usually passed as an ordered message list with clear speaker roles. System instructions remain stable, while user and assistant turns accumulate according to the memory strategy.",
        "When history grows too large, older messages can be summarized or selectively dropped while preserving essential facts."
      ],
      math: [
        "Next response = model(system_prompt + selected_history + latest_user_turn).",
        "The order of messages matters because it shapes the conversational state."
      ],
      diagram: ascii(
        "system message -> prior user/assistant turns -> latest user message -> model response"
      ),
      example: [
        "If the user says 'explain the previous formula again', the bot must pass the earlier explanation or a summary of it, otherwise 'previous' has no meaning to the model.",
        "This is why message ordering and state persistence matter."
      ],
      codeTitle: "Passing chat history to a model call",
      code: py(
        "messages = [",
        '    {"role": "system", "content": "You are a patient ML tutor."},',
        '    {"role": "user", "content": "Explain overfitting."},',
        '    {"role": "assistant", "content": "Overfitting happens when a model memorizes noise."},',
        '    {"role": "user", "content": "Now give one real-world example."}',
        "]",
        "",
        "for message in messages:",
        '    print(message["role"].upper(), ":", message["content"])'
      ),
      codeExplanation: [
        "Lines 1-6 build a conversation history list with explicit roles.",
        "The system message sets stable behavior, while user and assistant messages preserve dialogue context.",
        "Lines 8-9 print the ordered history, which in a real app would be sent to the model API."
      ],
      viva: [
        "Models do not remember past turns unless history is passed back.",
        "Use structured messages with roles.",
        "History order matters.",
        "Summarize or trim when the context gets too large."
      ],
      mistakes: [
        "Sending mixed text without speaker roles.",
        "Dropping critical prior turns when the user refers to them.",
        "Reusing stale history after a conversation reset."
      ],
      pitfalls: [
        "Pitfall: malformed role ordering weakens behavior. Mitigation: keep a strict message schema.",
        "Pitfall: repeated assistant text can reinforce earlier mistakes. Mitigation: allow correction and summary refresh after major updates."
      ],
      revision: [
        "Pass history explicitly.",
        "Use roles: system, user, assistant.",
        "Order matters.",
        "Trim and summarize when needed."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-16",
  number: 16,
  title: "RAG: Retrieval-Augmented Generation",
  overview:
    "RAG combines retrieval and generation so models can answer using external knowledge instead of relying only on parametric memory.",
  focus: ["Grounding", "Vector DBs", "Embeddings"],
  sections: [
    {
      title: "RAG Overview and Beyond Model Knowledge",
      summary:
        "RAG extends an LLM with a retrieval step so the answer can use fresh or domain-specific documents.",
      intuition: [
        "A base LLM remembers patterns from training, but it may not know your private notes, company policies, or today's updates. RAG solves that by fetching relevant documents first and then asking the model to answer using them.",
        "So instead of expecting the model to know everything, we give it the right book before asking the question."
      ],
      definitions: [
        { term: "RAG", meaning: "Retrieval-Augmented Generation, a system that retrieves external knowledge before generation." },
        { term: "Parametric Knowledge", meaning: "Knowledge stored implicitly in model weights." },
        { term: "Non-Parametric Knowledge", meaning: "Knowledge stored outside the model, such as documents in a database." },
        { term: "Retriever", meaning: "A component that fetches relevant documents for a query." }
      ],
      theory: [
        "RAG is useful when knowledge changes often, belongs to a private corpus, or must be traceable to sources. It reduces hallucination risk by grounding the answer in retrieved evidence.",
        "The standard flow is query -> embed -> retrieve documents -> inject context into prompt -> generate answer."
      ],
      math: [
        "Retriever approximates argmax over documents d of relevance(query, d).",
        "Generator then models P(answer | query, retrieved_documents)."
      ],
      diagram: ascii(
        "User query -> retriever -> relevant docs -> LLM -> grounded answer"
      ),
      example: [
        "A university chatbot can retrieve the latest exam policy PDF instead of relying on stale model memory.",
        "This is why RAG is usually preferred over fine-tuning for changing factual content."
      ],
      codeTitle: "A tiny manual retrieval pipeline",
      code: py(
        "from collections import Counter",
        "",
        "documents = [",
        '    "Cross-validation estimates model performance on unseen data.",',
        '    "Overfitting happens when a model learns noise.",',
        '    "Decision trees split data using impurity reduction."',
        "]",
        'query = "How does cross-validation help?"',
        "",
        "def simple_score(query_text, doc_text):",
        "    q_words = Counter(query_text.lower().split())",
        "    d_words = Counter(doc_text.lower().split())",
        "    return sum((q_words & d_words).values())",
        "",
        "best_doc = max(documents, key=lambda doc: simple_score(query, doc))",
        'print("Retrieved document:", best_doc)'
      ),
      codeExplanation: [
        "Lines 1-7 define a tiny document set and one query.",
        "Lines 9-12 build a simple overlap-based relevance scorer.",
        "Line 14 retrieves the document with the highest score.",
        "Line 15 prints the retrieved evidence. Real RAG uses embeddings and vector search, but this shows the core idea."
      ],
      viva: [
        "RAG combines retrieval with generation.",
        "Useful for private or changing knowledge.",
        "Retriever fetches evidence before answering.",
        "Grounding reduces hallucination."
      ],
      mistakes: [
        "Using RAG and then ignoring retrieved content in the prompt.",
        "Treating RAG as identical to fine-tuning.",
        "Retrieving too many irrelevant documents."
      ],
      pitfalls: [
        "Pitfall: weak retrieval gives weak answers. Mitigation: improve chunking, embeddings, and reranking.",
        "Pitfall: retrieved evidence may conflict. Mitigation: source-rank and ask the model to compare evidence explicitly."
      ],
      revision: [
        "RAG = retrieval + LLM generation.",
        "Best for fresh or private facts.",
        "Retriever quality is crucial.",
        "Use evidence to ground answers."
      ]
    },
    {
      title: "Grounding LLMs with External Data Integration",
      summary:
        "Grounding means forcing the model to answer from retrieved documents rather than from unsupported guesses.",
      intuition: [
        "If you ask a model to explain your own course notes, it should not guess from general internet patterns. It should read the exact notes and answer from them.",
        "Grounding turns the model from a free generator into an evidence-aware assistant."
      ],
      definitions: [
        { term: "Grounding", meaning: "Anchoring a model response in explicit external evidence." },
        { term: "Context Injection", meaning: "Placing retrieved information into the model prompt." },
        { term: "Retriever-Generator Pipeline", meaning: "A system where retrieval happens before the final model response." },
        { term: "Citation", meaning: "A reference to the source used for an answer." }
      ],
      theory: [
        "Grounded systems improve trust because they can show what source material influenced the answer. This is especially useful in education, policy, law, medicine, and enterprise search.",
        "A common design is to retrieve chunks, stuff them into a prompt template, and ask the LLM to answer only from the supplied context."
      ],
      math: [
        "Grounded answer quality depends on both retrieval recall and generator faithfulness.",
        "Even a strong generator cannot produce a correct grounded answer if the right evidence was never retrieved."
      ],
      diagram: ascii(
        "Query -> retrieve context chunks -> prompt template with context -> grounded LLM answer"
      ),
      example: [
        "An HR assistant should answer leave-policy questions from the latest company handbook, not from vague prior knowledge.",
        "This is the product meaning of grounding."
      ],
      codeTitle: "A basic LangChain retrieval chain",
      code: py(
        "from langchain_chroma import Chroma",
        "from langchain_openai import ChatOpenAI, OpenAIEmbeddings",
        "from langchain_core.documents import Document",
        "from langchain_core.prompts import ChatPromptTemplate",
        "from langchain.chains.combine_documents import create_stuff_documents_chain",
        "from langchain.chains import create_retrieval_chain",
        "",
        "docs = [",
        '    Document(page_content="Cross-validation evaluates a model on multiple folds of data."),',
        '    Document(page_content="Overfitting means memorizing training noise.")',
        "]",
        "",
        'vectorstore = Chroma.from_documents(docs, OpenAIEmbeddings(model="text-embedding-3-small"))',
        "retriever = vectorstore.as_retriever()",
        'prompt = ChatPromptTemplate.from_template("Answer only from this context: {context}\\n\\nQuestion: {input}")',
        "llm = ChatOpenAI(model='gpt-5.5')",
        "doc_chain = create_stuff_documents_chain(llm, prompt)",
        "rag_chain = create_retrieval_chain(retriever, doc_chain)",
        "",
        'response = rag_chain.invoke({"input": "What does cross-validation do?"})',
        'print(response["answer"])'
      ),
      codeExplanation: [
        "Lines 1-6 import current LangChain building blocks for a retrieval chain.",
        "Lines 8-11 create a tiny document set.",
        "Line 13 stores those documents in a Chroma vector store using OpenAI embeddings.",
        "Line 14 creates a retriever interface.",
        "Lines 15-17 define the prompt, the chat model, and the document-combining chain.",
        "Line 18 links retrieval and generation together.",
        "Lines 20-21 run one grounded question through the pipeline and print the answer."
      ],
      viva: [
        "Grounding uses retrieved evidence.",
        "Retrieved context is injected into the prompt.",
        "Retriever and generator are both important.",
        "Grounded answers are more trustworthy."
      ],
      mistakes: [
        "Giving the LLM the question without the retrieved documents.",
        "Retrieving chunks but not constraining the prompt to use them.",
        "Expecting source faithfulness without evaluation."
      ],
      pitfalls: [
        "Pitfall: prompt says 'answer from context' but model still improvises. Mitigation: add source citation requirements and evaluate faithfulness.",
        "Pitfall: low-quality chunking separates key facts from each other. Mitigation: tune chunk size and overlap carefully."
      ],
      revision: [
        "Grounding = answer from retrieved context.",
        "Context injection is the bridge.",
        "Chain design matters.",
        "Evaluate both retrieval and faithfulness."
      ]
    },
    {
      title: "Vector Databases: Chroma, FAISS",
      summary:
        "Vector databases store embeddings and let you retrieve the most similar chunks efficiently.",
      intuition: [
        "If you have thousands of document chunks, comparing a query vector with every chunk one by one becomes inefficient. Vector databases make nearest-neighbor search practical.",
        "Chroma and FAISS are popular options in educational RAG prototypes."
      ],
      definitions: [
        { term: "Vector Database", meaning: "A storage system optimized for similarity search over embeddings." },
        { term: "Nearest Neighbor Search", meaning: "Finding items whose vectors are closest to the query vector." },
        { term: "Index", meaning: "A data structure that speeds up retrieval queries." },
        { term: "Metadata", meaning: "Extra information stored with vectors, such as source file, page, or topic." }
      ],
      theory: [
        "FAISS is a high-performance vector similarity library widely used for local and large-scale nearest-neighbor search. Chroma is developer-friendly and integrates smoothly into many small to medium RAG applications.",
        "Choice depends on scale, deployment needs, persistence needs, and ecosystem convenience."
      ],
      math: [
        "Similarity search usually relies on cosine similarity, inner product, or Euclidean distance.",
        "Approximate nearest-neighbor indexes trade exactness for speed at large scale."
      ],
      diagram: ascii(
        "Documents -> embeddings -> vector index -> query vector -> nearest chunks"
      ),
      example: [
        "A notes search app can chunk all lecture notes, embed them, and use a vector database to fetch the most relevant pieces for the student's question.",
        "Metadata can preserve which lecture the answer came from."
      ],
      codeTitle: "Creating FAISS and Chroma stores from the same texts",
      code: py(
        "from langchain_community.vectorstores import FAISS",
        "from langchain_chroma import Chroma",
        "from langchain_openai import OpenAIEmbeddings",
        "",
        "texts = [",
        '    "Linear regression predicts continuous values.",',
        '    "Logistic regression predicts class probabilities.",',
        '    "Decision trees split data recursively."',
        "]",
        "",
        'embeddings = OpenAIEmbeddings(model="text-embedding-3-small")',
        "faiss_store = FAISS.from_texts(texts, embeddings)",
        "chroma_store = Chroma.from_texts(texts, embeddings)",
        "",
        'print(faiss_store.similarity_search("Which model predicts probabilities?", k=1)[0].page_content)',
        'print(chroma_store.similarity_search("Which model predicts probabilities?", k=1)[0].page_content)'
      ),
      codeExplanation: [
        "Lines 1-3 import FAISS, Chroma, and an embedding model wrapper.",
        "Lines 5-9 define a few short text chunks.",
        "Line 11 creates the embedding function.",
        "Lines 12-13 build both vector stores from the same texts.",
        "Lines 15-16 run the same similarity search on each store and print the best-matching chunk."
      ],
      viva: [
        "Vector DBs store embeddings for similarity search.",
        "FAISS is strong for efficient nearest-neighbor search.",
        "Chroma is developer-friendly for RAG apps.",
        "Metadata helps trace answer sources."
      ],
      mistakes: [
        "Thinking vector databases store only raw text and not embeddings.",
        "Ignoring metadata storage.",
        "Using one huge unchunked document instead of searchable pieces."
      ],
      pitfalls: [
        "Pitfall: wrong chunk size weakens retrieval. Mitigation: tune chunk size and overlap experimentally.",
        "Pitfall: exact search becomes slow at scale. Mitigation: use approximate indexes or scalable vector infrastructure."
      ],
      revision: [
        "Vector DBs power semantic retrieval.",
        "FAISS and Chroma are popular examples.",
        "Store chunks plus metadata.",
        "Retrieval quality depends on chunking and embeddings."
      ]
    },
    {
      title: "Embedding Models",
      summary:
        "Embedding models convert text into vectors suitable for semantic search, clustering, and retrieval.",
      intuition: [
        "If the retriever is the librarian, the embedding model is the way books and queries are encoded into a common search language.",
        "Good embeddings make related content land near each other in vector space."
      ],
      definitions: [
        { term: "Query Embedding", meaning: "The vector representation of the user's question." },
        { term: "Document Embedding", meaning: "The vector representation of a stored text chunk." },
        { term: "Dimensionality", meaning: "The number of components in the embedding vector." },
        { term: "Semantic Space", meaning: "The vector space where meaning similarity is expressed numerically." }
      ],
      theory: [
        "Different embedding models are optimized for different tasks, languages, and lengths. Choosing the embedding model is as important as choosing the LLM in a RAG system.",
        "A mismatch between embedding model behavior and document style can hurt retrieval even if generation is strong."
      ],
      math: [
        "Embedding function f maps text to R^d.",
        "Retrieval compares f(query) against f(document_i) using a similarity metric."
      ],
      diagram: ascii(
        "Query text -> query vector",
        "Chunk text -> chunk vector",
        "Compare vectors -> retrieve nearest chunks"
      ),
      example: [
        "An embedding model trained on general web text may behave differently from one tuned for technical documents. Technical notes often benefit from embeddings that handle domain terms well.",
        "This explains why retrieval quality can change after only swapping embedding models."
      ],
      codeTitle: "Creating embeddings locally with transformers",
      code: py(
        "import torch",
        "from transformers import AutoTokenizer, AutoModel",
        "",
        'tokenizer = AutoTokenizer.from_pretrained("distilbert-base-uncased")',
        'model = AutoModel.from_pretrained("distilbert-base-uncased")',
        'texts = ["cross validation", "model evaluation", "decision trees"]',
        "",
        'inputs = tokenizer(texts, padding=True, truncation=True, return_tensors="pt")',
        "with torch.no_grad():",
        "    outputs = model(**inputs)",
        "",
        "embeddings = outputs.last_hidden_state.mean(dim=1)",
        'print("Embedding matrix shape:", embeddings.shape)'
      ),
      codeExplanation: [
        "Lines 1-2 import PyTorch and transformer model helpers.",
        "Lines 4-6 load a pretrained encoder and define three short texts.",
        "Line 8 tokenizes all texts together.",
        "Lines 9-10 run the encoder without gradients.",
        "Line 12 mean-pools token representations into one embedding per text.",
        "Line 13 prints the final embedding matrix shape."
      ],
      viva: [
        "Embedding models encode semantics into vectors.",
        "Both queries and documents must use a compatible embedding space.",
        "Retrieval quality depends strongly on embeddings.",
        "Dimensionality is the vector length."
      ],
      mistakes: [
        "Switching embedding models without rebuilding the vector index.",
        "Using document and query encoders inconsistently.",
        "Assuming any embedding model works equally well on all domains."
      ],
      pitfalls: [
        "Pitfall: long chunks blur meaning into one vector. Mitigation: chunk documents at a reasonable granularity.",
        "Pitfall: multilingual or domain mismatch hurts recall. Mitigation: choose an embedding model suited to the target language and content."
      ],
      revision: [
        "Embeddings drive retrieval quality.",
        "Query and document vectors must be compatible.",
        "Chunking and model choice both matter.",
        "Reindex when you change the embedding model."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-17",
  number: 17,
  title: "Rapid Prototyping Tools",
  overview:
    "Rapid prototyping tools help students and teams turn ML and GenAI ideas into working demos quickly without building a full frontend stack first.",
  focus: ["Fast demos", "Streamlit", "Gradio"],
  sections: [
    {
      title: "GenAI Rapid Prototyping",
      summary:
        "Rapid prototyping means validating the product idea quickly before investing in full engineering complexity.",
      intuition: [
        "If the core ML idea is still uncertain, spending weeks on a polished frontend is risky. A quick prototype helps test value, workflow, and failure modes first.",
        "In GenAI, prototypes are especially useful because prompt quality, latency, and grounding often need real user testing."
      ],
      definitions: [
        { term: "Prototype", meaning: "An early working version used to test ideas quickly." },
        { term: "Feedback Loop", meaning: "The cycle of building, testing, learning, and improving." },
        { term: "MVP", meaning: "Minimum viable product, the smallest version that can still deliver value." },
        { term: "UX", meaning: "User experience, or how people interact with the system." }
      ],
      theory: [
        "Rapid prototyping helps answer practical questions: does the model solve the user's pain point, is latency acceptable, what prompts work best, and where do failures happen?",
        "Tools such as Streamlit and Gradio reduce UI overhead so more energy can be spent on data, prompts, retrieval, and evaluation."
      ],
      math: [
        "Prototype value is often measured by learning speed per unit development effort, not by visual polish.",
        "Earlier feedback reduces wasted engineering effort on the wrong solution."
      ],
      diagram: ascii(
        "Idea -> prototype -> user feedback -> improve model/prompt -> stronger product"
      ),
      example: [
        "A student may prototype a note summarizer in one afternoon and discover that users actually want viva question generation more than summarization.",
        "That insight is cheap only if you prototype quickly."
      ],
      codeTitle: "A tiny Streamlit idea validator",
      code: py(
        "import streamlit as st",
        "",
        'st.title("ML Notes Helper")',
        'topic = st.text_input("Enter a topic")',
        "",
        "if topic:",
        '    st.write(f"Prototype insight: users searched for `{topic}`.")',
        '    st.info("This quick prototype can later be connected to an LLM or retrieval backend.")'
      ),
      codeExplanation: [
        "Line 1 imports Streamlit.",
        "Line 3 creates the page title.",
        "Line 4 creates a simple text input for the topic.",
        "Lines 6-8 display a basic response when the user enters something, showing how quickly an interaction can be tested."
      ],
      viva: [
        "Rapid prototyping is about fast learning, not maximum polish.",
        "Use it to validate workflow, prompts, and user need.",
        "Streamlit and Gradio reduce frontend overhead.",
        "Prototype before over-engineering."
      ],
      mistakes: [
        "Optimizing visual polish before validating usefulness.",
        "Treating a prototype as production-ready architecture.",
        "Skipping user feedback on GenAI behavior."
      ],
      pitfalls: [
        "Pitfall: prototype performance hides future scaling issues. Mitigation: label prototypes clearly and profile later.",
        "Pitfall: users mistake the prototype for final quality. Mitigation: communicate scope and gather structured feedback."
      ],
      revision: [
        "Prototype fast to learn fast.",
        "Validate value before heavy engineering.",
        "Focus on the ML/GenAI loop.",
        "Do not confuse prototype with production."
      ]
    },
    {
      title: "HTML/CSS Limitations",
      summary:
        "Plain HTML/CSS gives control, but building interactive ML demos from scratch can slow experimentation.",
      intuition: [
        "If your main goal is testing an ML idea, manually wiring layout, forms, backend endpoints, and deployment can become a distraction.",
        "HTML/CSS is powerful for production interfaces, but not always the fastest choice for first experiments."
      ],
      definitions: [
        { term: "Frontend Boilerplate", meaning: "Repeated setup code needed for UI structure, styling, and interactions." },
        { term: "Static UI", meaning: "A page that does not automatically reflect live Python model execution." },
        { term: "Integration Overhead", meaning: "Extra effort needed to connect multiple system parts together." },
        { term: "Rapid Iteration", meaning: "Changing and testing ideas quickly in short cycles." }
      ],
      theory: [
        "HTML/CSS usually requires separate frontend-backend coordination, API routes, deployment setup, and manual state wiring. For polished products this is fine, but for quick ML demos it slows iteration.",
        "Python-first app frameworks are attractive because the model code and the interface can live in one file during experimentation."
      ],
      math: [
        "For prototypes, development time often matters more than UI expressiveness.",
        "Reducing integration overhead can shorten the experiment cycle dramatically."
      ],
      diagram: ascii(
        "HTML/CSS route: UI + JS + backend + API glue",
        "Rapid app route: Python UI + model code together"
      ),
      example: [
        "A student building a sentiment demo in raw HTML/CSS may spend more time wiring form submission and deployment than actually improving the model.",
        "That is why rapid app frameworks are common in labs and hackathons."
      ],
      codeTitle: "A Python-first alternative to manual frontend glue",
      code: py(
        "import streamlit as st",
        "from sklearn.feature_extraction.text import CountVectorizer",
        "from sklearn.linear_model import LogisticRegression",
        "",
        'texts = ["good movie", "bad acting", "excellent story", "boring film"]',
        "labels = [1, 0, 1, 0]",
        "vectorizer = CountVectorizer()",
        "X = vectorizer.fit_transform(texts)",
        "model = LogisticRegression().fit(X, labels)",
        "",
        'st.title("Sentiment Demo Without Frontend Boilerplate")',
        'user_text = st.text_input("Enter review text")',
        "if user_text:",
        "    pred = model.predict(vectorizer.transform([user_text]))[0]",
        '    st.write("Positive" if pred == 1 else "Negative")'
      ),
      codeExplanation: [
        "Lines 1-3 import Streamlit and a tiny text classification stack.",
        "Lines 5-8 create and vectorize a toy dataset, then train logistic regression.",
        "Line 10 sets a page title.",
        "Line 11 creates a text box for user input.",
        "Lines 12-14 run the prediction directly inside the app without separate frontend-backend glue."
      ],
      viva: [
        "HTML/CSS is flexible but slower for quick ML demos.",
        "Rapid Python UI tools reduce integration overhead.",
        "Prototype choice depends on goal: speed vs full control.",
        "Use the right tool for the stage of the project."
      ],
      mistakes: [
        "Calling HTML/CSS bad instead of understanding it as a different tradeoff.",
        "Skipping production considerations entirely after a prototype succeeds.",
        "Overbuilding the UI before validating the model."
      ],
      pitfalls: [
        "Pitfall: prototype frameworks may feel limiting later. Mitigation: treat them as early validation tools, not always final architecture.",
        "Pitfall: students never learn core web concepts. Mitigation: use rapid tools first, then graduate to custom frontend when needed."
      ],
      revision: [
        "HTML/CSS offers control, not always speed.",
        "Rapid tools remove boilerplate.",
        "Choose by project stage.",
        "Prototype fast, product later."
      ]
    },
    {
      title: "Introduction to Streamlit",
      summary:
        "Streamlit is a Python-first framework for quickly building data apps and ML demos with minimal UI code.",
      intuition: [
        "You write normal Python, and Streamlit turns it into an interactive web app. This is very friendly for students already comfortable with notebooks.",
        "Widgets such as text inputs, sliders, and file uploaders are just Python function calls."
      ],
      definitions: [
        { term: "Widget", meaning: "An interactive UI control such as a slider, button, or input box." },
        { term: "Reactive App", meaning: "An app that re-runs or updates based on user interaction." },
        { term: "Sidebar", meaning: "A separate UI area often used for controls and settings." },
        { term: "Session State", meaning: "Stored values that persist across Streamlit reruns." }
      ],
      theory: [
        "Streamlit is ideal for dashboards, note explorers, model demos, and internal tools. It reduces friction between model code and user interaction.",
        "Its execution model reruns the script on interaction, so state management becomes important for more complex apps."
      ],
      math: [
        "The main optimization is developer speed, not low-level frontend flexibility.",
        "Session state behaves like app memory across reruns."
      ],
      diagram: ascii(
        "Python script -> Streamlit runtime -> interactive web app"
      ),
      example: [
        "A lecture notes demo can let users choose a topic from the sidebar and instantly show summaries or quiz questions.",
        "This is why Streamlit is common for classroom demos."
      ],
      codeTitle: "A small Streamlit ML calculator",
      code: py(
        "import streamlit as st",
        "",
        'st.title("Model Evaluation Helper")',
        'mae = st.number_input("Enter MAE", min_value=0.0, value=2.5)',
        'rmse = st.number_input("Enter RMSE", min_value=0.0, value=3.2)',
        "",
        "if rmse >= mae:",
        '    st.success("RMSE being higher than MAE suggests larger errors are being penalized more strongly.")'
      ),
      codeExplanation: [
        "Line 1 imports Streamlit.",
        "Line 3 creates the app title.",
        "Lines 4-5 create two numeric input widgets.",
        "Lines 7-8 show a contextual interpretation when the values meet a simple condition."
      ],
      viva: [
        "Streamlit is Python-first and beginner-friendly.",
        "Widgets are created with simple function calls.",
        "It is excellent for dashboards and ML demos.",
        "Session state matters for bigger apps."
      ],
      mistakes: [
        "Ignoring the rerun model and getting confused about lost state.",
        "Treating Streamlit as a drop-in production architecture without evaluation.",
        "Writing very heavy computations on every widget change without caching."
      ],
      pitfalls: [
        "Pitfall: repeated expensive model loading slows the app. Mitigation: cache models or resources.",
        "Pitfall: complex interaction flows become messy in one script. Mitigation: organize logic and use session state clearly."
      ],
      revision: [
        "Streamlit turns Python into a web app quickly.",
        "Great for demos and dashboards.",
        "Widgets are simple.",
        "Remember reruns and session state."
      ]
    },
    {
      title: "Gradio Introduction",
      summary:
        "Gradio makes it easy to expose ML and GenAI functions through lightweight web interfaces and shareable demos.",
      intuition: [
        "Where Streamlit feels like building a small app page, Gradio often feels like wrapping a function with an interface quickly.",
        "This is especially convenient for model demos such as text generation, image inputs, and audio interfaces."
      ],
      definitions: [
        { term: "Interface", meaning: "A Gradio wrapper that connects input components, a Python function, and output components." },
        { term: "Component", meaning: "A UI element such as a textbox, image uploader, or audio recorder." },
        { term: "Launch", meaning: "Starting the local Gradio web server for the demo." },
        { term: "Share Link", meaning: "A temporary public link that can expose a demo for testing." }
      ],
      theory: [
        "Gradio is strong for quick model demos because input and output components are explicit and the connection to Python functions is direct.",
        "It supports text, image, audio, and chat interfaces, making it especially useful for multimodal prototypes."
      ],
      math: [
        "The interface simply maps input space -> Python function -> output space.",
        "The main performance questions are inference latency and user interaction flow."
      ],
      diagram: ascii(
        "User input component -> Python function -> output component"
      ),
      example: [
        "A student can wrap a sentiment classifier, image captioner, or chatbot in a Gradio interface within minutes.",
        "This makes Gradio popular in model-sharing demos."
      ],
      codeTitle: "A minimal Gradio text demo",
      code: py(
        "import gradio as gr",
        "",
        "def explain_topic(topic):",
        '    return f"Quick explanation placeholder for: {topic}"',
        "",
        "demo = gr.Interface(",
        "    fn=explain_topic,",
        '    inputs=gr.Textbox(label="Topic"),',
        '    outputs=gr.Textbox(label="Explanation"),',
        '    title="ML Topic Explainer"',
        ")",
        "",
        "demo.launch()"
      ),
      codeExplanation: [
        "Line 1 imports Gradio.",
        "Lines 3-4 define a Python function that will power the interface.",
        "Lines 6-11 build a Gradio interface by connecting the function to input and output components.",
        "Line 13 launches the local web app."
      ],
      viva: [
        "Gradio wraps Python functions into web demos.",
        "It supports many modalities with components.",
        "Interface is a core Gradio abstraction.",
        "Useful for quick shareable model demos."
      ],
      mistakes: [
        "Launching demos publicly without thinking about safety or secrets.",
        "Using a blocking function without handling slow inference.",
        "Assuming toy demo code is production security."
      ],
      pitfalls: [
        "Pitfall: long model latency makes the demo feel broken. Mitigation: show progress indicators or optimize inference.",
        "Pitfall: public demo endpoints can be abused. Mitigation: add rate limits, gating, or keep the demo private."
      ],
      revision: [
        "Gradio = fast function-to-demo tool.",
        "Great for text, image, audio, and chat demos.",
        "Interface + components are core concepts.",
        "Think about safety before sharing publicly."
      ]
    },
    {
      title: "Building ML UIs with Python",
      summary:
        "Python-first UI frameworks let you package preprocessing, model inference, and visualization in one app flow.",
      intuition: [
        "Instead of splitting the project into many moving pieces too early, you can keep model logic and interface in the same Python app while learning or prototyping.",
        "This makes classroom projects easier to build, explain, and iterate."
      ],
      definitions: [
        { term: "Inference Pipeline", meaning: "The sequence of steps from raw user input to final prediction or explanation." },
        { term: "End-to-End Demo", meaning: "A working flow that covers input, processing, model output, and display." },
        { term: "Deployment", meaning: "Making the app available outside your local machine." },
        { term: "User Input Validation", meaning: "Checking that the user's input is in the expected format before using it." }
      ],
      theory: [
        "A Python ML UI usually contains input collection, preprocessing, model inference, postprocessing, and output rendering. Keeping these together helps debugging and teaching.",
        "Once the concept is validated, the same logic can later be separated into APIs, services, or custom web frontends."
      ],
      math: [
        "The app pipeline is input -> preprocess -> model -> output, but good UX also includes error handling and explanation.",
        "Validation reduces failure probability before the model is even called."
      ],
      diagram: ascii(
        "User input -> preprocessing -> ML model -> explanation / prediction -> UI display"
      ),
      example: [
        "A marks prediction tool can take hours studied as input, run a regression model, and display both the predicted marks and an interpretation message.",
        "This is a compact end-to-end student project pattern."
      ],
      codeTitle: "A small Streamlit regression app",
      code: py(
        "import streamlit as st",
        "import numpy as np",
        "from sklearn.linear_model import LinearRegression",
        "",
        "X = np.array([[1], [2], [3], [4], [5]])",
        "y = np.array([35, 45, 55, 65, 75])",
        "model = LinearRegression().fit(X, y)",
        "",
        'st.title("Study Hours Predictor")',
        'hours = st.slider("Hours studied", min_value=1, max_value=10, value=4)',
        "prediction = model.predict([[hours]])[0]",
        'st.write("Predicted marks:", round(prediction, 2))'
      ),
      codeExplanation: [
        "Lines 1-3 import Streamlit, NumPy, and linear regression.",
        "Lines 5-7 create a tiny training dataset and fit the model.",
        "Line 9 creates the app title.",
        "Line 10 creates a slider widget for study hours.",
        "Line 11 predicts marks for the selected value.",
        "Line 12 displays the result in the app."
      ],
      viva: [
        "Python-first UIs help build end-to-end ML demos quickly.",
        "The pipeline includes input, preprocessing, model, and output.",
        "Validation and explanation improve user experience.",
        "These tools are ideal for learning and prototyping."
      ],
      mistakes: [
        "Ignoring input validation.",
        "Training heavy models on every user interaction.",
        "Building a demo without showing how the prediction should be interpreted."
      ],
      pitfalls: [
        "Pitfall: toy training inside the UI is fine for learning but not for serious systems. Mitigation: load pretrained artifacts in realistic apps.",
        "Pitfall: no separation of concerns in larger apps. Mitigation: refactor model, data, and UI layers once the prototype grows."
      ],
      revision: [
        "Python UIs speed up ML demos.",
        "Keep the flow end to end.",
        "Validate user input.",
        "Refactor later if the prototype becomes a product."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-18",
  number: 18,
  title: "Agentic AI: Components",
  overview:
    "Agentic AI systems combine LLM reasoning with tools, memory, and planning so they can act over multi-step tasks instead of replying in one isolated turn.",
  focus: ["Agent design", "Planning", "Model ecosystem"],
  sections: [
    {
      title: "Key Components: LLM as Brain, Tools Integration, Memory Management",
      summary:
        "An agent usually needs a reasoning core, external tools, and memory to behave usefully across tasks.",
      intuition: [
        "A plain chatbot only talks. An agent can also look things up, call APIs, read files, or use a calculator. For that, it needs a brain to decide, tools to act, and memory to stay coherent.",
        "If any one of these parts is weak, the whole agent becomes unreliable."
      ],
      definitions: [
        { term: "Agent", meaning: "A system that reasons about a goal and can take actions using tools or workflows." },
        { term: "LLM as Brain", meaning: "Using the language model to interpret goals, choose actions, and synthesize outputs." },
        { term: "Tool", meaning: "An external capability such as a calculator, search API, database call, or code executor." },
        { term: "Memory", meaning: "Stored information the agent uses to remain consistent across steps or sessions." }
      ],
      theory: [
        "The LLM interprets the task and decides what to do next. Tools extend capability beyond text generation, allowing the agent to fetch facts, perform calculations, or take actions. Memory stores relevant prior state so the agent can continue multi-step work coherently.",
        "A good agent architecture separates what the model decides, what tools can do, and what memory persists."
      ],
      math: [
        "Agent loop idea: state_t -> LLM decision -> tool action -> updated state_(t+1).",
        "The agent's quality depends on the policy that maps current state to the next action."
      ],
      diagram: ascii(
        "Goal -> LLM planner/brain -> choose tool -> tool output -> memory update -> next action"
      ),
      example: [
        "A student support agent may read the user's question, search lecture notes, store the selected lecture in memory, and then respond with grounded explanations.",
        "This is more than plain generation because the system actually uses external resources."
      ],
      codeTitle: "A tiny agent with a tool and memory",
      code: py(
        "memory = []",
        "",
        "def calculator_tool(expression):",
        "    return eval(expression)",
        "",
        "def agent(user_query):",
        "    memory.append(user_query)",
        '    if "calculate" in user_query.lower():',
        "        expression = user_query.lower().replace('calculate', '').strip()",
        "        result = calculator_tool(expression)",
        '        return f"Tool result: {result}"',
        '    return "No tool needed. I can answer directly."',
        "",
        'print(agent("Calculate 7 * 8"))',
        'print("Memory:", memory)'
      ),
      codeExplanation: [
        "Line 1 creates a simple memory list.",
        "Lines 3-4 define a calculator tool.",
        "Lines 6-11 define the agent loop: store the user query, detect whether a tool is needed, run the tool, and return the result.",
        "Lines 13-14 call the agent and print both the answer and the stored memory."
      ],
      viva: [
        "Agentic AI combines reasoning, tools, and memory.",
        "LLM acts like the decision-making brain.",
        "Tools extend capability beyond text generation.",
        "Memory preserves continuity across steps."
      ],
      mistakes: [
        "Calling any chatbot an agent even when it has no tools or action loop.",
        "Storing every detail in memory without filtering relevance.",
        "Trusting tool output without validation."
      ],
      pitfalls: [
        "Pitfall: too much memory confuses the agent. Mitigation: store only relevant task state and summaries.",
        "Pitfall: insecure tool use can trigger harmful actions. Mitigation: add tool permissions, validation, and human approval where needed."
      ],
      revision: [
        "Agent = brain + tools + memory.",
        "LLM chooses, tools act, memory persists.",
        "State update after each step matters.",
        "Design clear boundaries between components."
      ]
    },
    {
      title: "Planning Mechanisms in Agentic AI",
      summary:
        "Planning helps an agent break a complex task into smaller steps before acting.",
      intuition: [
        "If a task is long or multi-part, answering immediately may fail. A planner first decomposes the goal into steps such as retrieve notes, summarize them, generate quiz questions, and then review.",
        "Planning reduces random wandering and makes the agent more deliberate."
      ],
      definitions: [
        { term: "Planning", meaning: "Choosing an ordered sequence of sub-steps to achieve a goal." },
        { term: "Subtask", meaning: "A smaller task inside a larger objective." },
        { term: "Execution", meaning: "Actually carrying out planned steps using tools or model calls." },
        { term: "Reflection", meaning: "Reviewing progress and adjusting the plan when needed." }
      ],
      theory: [
        "Planning can be fixed, LLM-generated, or graph-based. Some systems plan once and execute, while others re-plan after each step based on new observations.",
        "Longer tasks often benefit from explicit planning because it externalizes reasoning and reduces missed steps."
      ],
      math: [
        "Goal G can be decomposed into ordered actions a_1, a_2, ..., a_n.",
        "Re-planning treats the environment as dynamic, updating the plan as state changes."
      ],
      diagram: ascii(
        "Goal -> planner -> step list -> execute step -> observe -> continue or re-plan"
      ),
      example: [
        "An assignment-writing agent may plan to gather references, extract key points, draft sections, and then edit for coherence.",
        "This is more reliable than asking for the full output in one uncontrolled jump."
      ],
      codeTitle: "A tiny planner-executor pattern",
      code: py(
        "def make_plan(task):",
        '    return ["Understand task", "Retrieve relevant information", "Draft answer", "Review answer"]',
        "",
        "def execute_plan(plan):",
        "    for step in plan:",
        '        print("Executing:", step)',
        "",
        'plan = make_plan("Prepare ML viva notes")',
        'print("Plan:", plan)',
        "execute_plan(plan)"
      ),
      codeExplanation: [
        "Lines 1-2 define a simple planner that returns a reusable step list.",
        "Lines 4-6 define an executor that iterates through those steps.",
        "Lines 8-10 create a plan for one task, print it, and execute each step in order."
      ],
      viva: [
        "Planning decomposes complex goals into subtasks.",
        "Execution follows the plan.",
        "Some agents re-plan based on new information.",
        "Planning improves reliability on long tasks."
      ],
      mistakes: [
        "Using no planning for clearly multi-step problems.",
        "Creating a plan but never revisiting it after failures.",
        "Making plans too vague to execute."
      ],
      pitfalls: [
        "Pitfall: overly detailed plans waste tokens. Mitigation: plan at the right level of abstraction.",
        "Pitfall: planner hallucination creates useless steps. Mitigation: validate plans against available tools and constraints."
      ],
      revision: [
        "Plan before acting on complex tasks.",
        "Break goals into manageable steps.",
        "Re-plan when state changes.",
        "Keep plans actionable."
      ]
    },
    {
      title: "Closed Source LLMs: GPT, Gemini",
      summary:
        "Closed-source LLMs are provider-hosted models accessed through APIs rather than fully inspectable local weights.",
      intuition: [
        "You can use the model's capability, but you usually do not get the full training weights or low-level internals. Instead, the provider exposes an API and manages the infrastructure.",
        "This is convenient for speed and performance, but it creates dependence on provider pricing, quotas, and policy."
      ],
      definitions: [
        { term: "Closed Source", meaning: "A model or system whose full weights or training pipeline are not openly released." },
        { term: "Hosted Inference", meaning: "Running the model on the provider's servers through an API." },
        { term: "Latency", meaning: "The time taken to receive a response after making a request." },
        { term: "Quota Dependence", meaning: "Reliance on the provider's pricing and rate-limit rules." }
      ],
      theory: [
        "Closed-source LLMs such as GPT and Gemini often offer strong performance, frequent upgrades, tool ecosystems, and managed reliability. They are excellent for rapid deployment when hosted infrastructure is acceptable.",
        "Tradeoffs include vendor lock-in, less visibility into internals, data-governance questions, and dependency on API access."
      ],
      math: [
        "Operational tradeoff: performance benefit versus cost, quota, and control limitations.",
        "The total system objective includes accuracy, latency, spend, and governance constraints."
      ],
      diagram: ascii(
        "App -> provider API -> closed-source model -> output"
      ),
      example: [
        "A student project may use GPT or Gemini to ship faster because there is no need to host a large model locally.",
        "A company with strict data or cost constraints may evaluate whether the convenience tradeoff is acceptable."
      ],
      codeTitle: "Using GPT and Gemini through their Python SDKs",
      code: py(
        "from openai import OpenAI",
        "from google import genai",
        "",
        "openai_client = OpenAI()",
        "gemini_client = genai.Client()",
        "",
        'openai_reply = openai_client.responses.create(model="gpt-5.5", input="What is a decision tree?")',
        'gemini_reply = gemini_client.models.generate_content(model="gemini-2.5-flash", contents="What is a decision tree?")',
        "",
        'print("GPT:", openai_reply.output_text)',
        'print("Gemini:", gemini_reply.text)'
      ),
      codeExplanation: [
        "Lines 1-2 import the OpenAI and Google GenAI clients.",
        "Lines 4-5 initialize both provider clients.",
        "Lines 7-8 send the same question to a GPT-family model and a Gemini-family model.",
        "Lines 10-11 print both responses for comparison."
      ],
      viva: [
        "Closed-source LLMs are accessed through hosted APIs.",
        "They often offer strong performance and managed infrastructure.",
        "Tradeoffs include cost, quotas, and vendor dependence.",
        "GPT and Gemini are common examples."
      ],
      mistakes: [
        "Calling hosted API models open source because an SDK is public.",
        "Ignoring provider pricing and usage policy.",
        "Assuming hosted models solve privacy questions automatically."
      ],
      pitfalls: [
        "Pitfall: provider model changes affect behavior. Mitigation: pin versions when possible and regression-test outputs.",
        "Pitfall: one provider outage blocks the app. Mitigation: design fallback behavior or multi-provider strategies."
      ],
      revision: [
        "Closed-source = provider-managed access.",
        "Fast to use, less control.",
        "Watch cost, latency, and lock-in.",
        "GPT and Gemini are standard examples."
      ]
    },
    {
      title: "Open Source LLMs: Ollama, LLaMA, Gemma",
      summary:
        "Open or open-weight model ecosystems offer more control and local deployment options, often at the cost of setup effort and resource demands.",
      intuition: [
        "Instead of calling a remote provider, you can run models locally or on your own servers. This gives more control over privacy and customization.",
        "Ollama makes local serving easier, while model families such as LLaMA and Gemma provide the actual weights or compatible checkpoints."
      ],
      definitions: [
        { term: "Open-Weight Model", meaning: "A model whose weights are released for use under a stated license." },
        { term: "Local Inference", meaning: "Running the model on your own machine instead of through a remote API." },
        { term: "Ollama", meaning: "A local model runner and API server that simplifies running LLMs on personal hardware." },
        { term: "Quantization", meaning: "Reducing model precision to lower memory and compute requirements." }
      ],
      theory: [
        "Open-source or open-weight ecosystems offer privacy, customization, and offline use. They are attractive for experimentation, controlled environments, or avoiding vendor lock-in.",
        "The tradeoffs are hardware requirements, model management, potentially lower performance on some tasks, and the need to maintain the serving stack yourself."
      ],
      math: [
        "Local deployment shifts cost from per-call billing to hardware and operations cost.",
        "Quantization trades a small amount of precision for much lower memory usage."
      ],
      diagram: ascii(
        "App -> local runtime (Ollama) -> local model (LLaMA / Gemma) -> output"
      ),
      example: [
        "A college lab with limited internet access may prefer local models for classroom demos. A privacy-sensitive internal knowledge bot may also favor self-hosting.",
        "Ollama is popular because it exposes a simple local HTTP interface."
      ],
      codeTitle: "Calling a local Ollama-served model",
      code: py(
        "import requests",
        "",
        "payload = {",
        '    "model": "gemma3:latest",',
        '    "prompt": "Explain reinforcement learning in simple words.",',
        '    "stream": False',
        "}",
        "",
        'response = requests.post("http://localhost:11434/api/generate", json=payload, timeout=60)',
        "data = response.json()",
        'print(data["response"])'
      ),
      codeExplanation: [
        "Line 1 imports the requests library.",
        "Lines 3-7 build a payload for Ollama's local generation API.",
        "Line 9 sends the request to the default local Ollama server address.",
        "Line 10 parses the returned JSON.",
        "Line 11 prints the generated response text."
      ],
      viva: [
        "Open-weight models give more deployment control.",
        "Ollama simplifies local serving.",
        "Local inference helps privacy and offline use.",
        "Quantization reduces hardware needs."
      ],
      mistakes: [
        "Assuming open-weight models are always cheaper in practice without counting hardware and maintenance.",
        "Ignoring model license terms.",
        "Expecting laptop hardware to run any large model comfortably."
      ],
      pitfalls: [
        "Pitfall: local models may underperform on advanced tasks. Mitigation: benchmark on your real use case before committing.",
        "Pitfall: GPU memory limits block deployment. Mitigation: use smaller models, quantization, or server hardware."
      ],
      revision: [
        "Open-weight = more control.",
        "Ollama runs local models easily.",
        "Trade remote cost for hardware cost.",
        "Check licenses and hardware limits."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-19",
  number: 19,
  title: "Agentic AI: Control Flow",
  overview:
    "Once an agent has tools and memory, the next challenge is control flow: how reasoning, state updates, branching, and graph execution are coordinated over time.",
  focus: ["ReAct", "State", "LangGraph"],
  sections: [
    {
      title: "ReAct Framework: Reason + Act",
      summary:
        "ReAct alternates between reasoning steps and tool actions instead of forcing the model to answer everything in one shot.",
      intuition: [
        "When solving a task, humans often think a bit, do something, inspect the result, and continue. ReAct gives agents a similar loop: reason, act, observe, then reason again.",
        "This reduces blind guessing because the model can fetch information before committing to a final answer."
      ],
      definitions: [
        { term: "ReAct", meaning: "A framework where the model interleaves reasoning traces and external actions." },
        { term: "Observation", meaning: "The result returned by a tool after the agent acts." },
        { term: "Action Step", meaning: "A concrete tool call or external operation chosen by the agent." },
        { term: "Reasoning Trace", meaning: "Intermediate thinking that guides the next action." }
      ],
      theory: [
        "ReAct-style agents are useful when tasks require tool use, retrieval, or multi-step verification. The framework separates what the model thinks from what the environment reveals.",
        "The biggest benefit is reduced hallucination on tool-reachable tasks because the model can inspect tool observations before answering."
      ],
      math: [
        "Loop: state_t -> reason_t -> action_t -> observation_t -> state_(t+1).",
        "The final answer depends on both reasoning and observed tool outputs."
      ],
      diagram: ascii(
        "Question -> reason -> act -> observe -> reason -> act -> final answer"
      ),
      example: [
        "A notes agent asked 'What is the formula for F1 score?' can first search stored notes, observe the retrieved formula, and then answer instead of guessing from memory.",
        "That is the practical logic of ReAct."
      ],
      codeTitle: "A tiny ReAct-style loop",
      code: py(
        "knowledge = {'f1 score': 'F1 = 2 * (precision * recall) / (precision + recall)'}",
        "",
        "def search_tool(query):",
        "    return knowledge.get(query.lower(), 'No result found')",
        "",
        "question = 'f1 score'",
        'thought = "I should look up the exact formula before answering."',
        'action = "search_tool"',
        "observation = search_tool(question)",
        'final_answer = f"Thought: {thought}\\nAction: {action}\\nObservation: {observation}"',
        "print(final_answer)"
      ),
      codeExplanation: [
        "Line 1 defines a tiny knowledge store.",
        "Lines 3-4 create a simple search tool.",
        "Lines 6-10 simulate one ReAct cycle: identify the question, reason about using a tool, call the tool, observe its result, and assemble a final answer."
      ],
      viva: [
        "ReAct = reason plus act.",
        "Tool observations guide later reasoning.",
        "Useful for multi-step tasks.",
        "Reduces unsupported guessing on tool-available problems."
      ],
      mistakes: [
        "Using ReAct when no tool or multi-step reasoning is needed.",
        "Ignoring tool observations and answering from memory anyway.",
        "Letting the reasoning loop run forever without stop rules."
      ],
      pitfalls: [
        "Pitfall: repeated tool loops waste tokens and time. Mitigation: cap steps and stop when confidence is sufficient.",
        "Pitfall: tool failures break the chain. Mitigation: add fallback and error-handling branches."
      ],
      revision: [
        "Reason -> act -> observe -> repeat.",
        "Useful when tools matter.",
        "Observations improve answer quality.",
        "Add clear stop conditions."
      ]
    },
    {
      title: "State Management of AI Agents",
      summary:
        "Agent state stores the evolving task context, memory, tool results, and progress needed across multiple steps.",
      intuition: [
        "An agent is like a workflow in motion. To stay coherent, it must remember what has already happened, what the current goal is, and what outputs have been produced so far.",
        "Without explicit state, long agent runs become brittle and hard to debug."
      ],
      definitions: [
        { term: "Agent State", meaning: "The structured data representing the agent's current task context and progress." },
        { term: "Checkpoint", meaning: "A saved state snapshot that can be resumed later." },
        { term: "Mutable State", meaning: "State that changes as the workflow progresses." },
        { term: "Deterministic Field", meaning: "A state value updated by rules rather than by free-form generation." }
      ],
      theory: [
        "State may include the user goal, retrieved documents, tool outputs, conversation memory, pending steps, and final result. Keeping state explicit makes agents easier to test and inspect.",
        "In advanced systems, checkpoints let agents recover from crashes or resume long-running workflows."
      ],
      math: [
        "State_(t+1) = update(State_t, action_t, observation_t).",
        "The transition function should be understandable and, where possible, testable."
      ],
      diagram: ascii(
        "Current state + action result -> state update -> next state"
      ),
      example: [
        "A research agent may store the query, papers already read, notes extracted, and whether a final summary has been drafted.",
        "That stored state prevents duplicate work and supports recovery."
      ],
      codeTitle: "A simple typed agent state",
      code: py(
        "from dataclasses import dataclass, field",
        "",
        "@dataclass",
        "class AgentState:",
        "    goal: str",
        "    retrieved_docs: list = field(default_factory=list)",
        "    notes: list = field(default_factory=list)",
        "    status: str = 'planning'",
        "",
        "state = AgentState(goal='Prepare viva notes on RAG')",
        "state.retrieved_docs.append('RAG combines retrieval and generation.')",
        "state.status = 'drafting'",
        "print(state)"
      ),
      codeExplanation: [
        "Lines 1-2 import dataclass helpers.",
        "Lines 4-8 define a structured state object containing the goal, retrieved documents, notes, and status.",
        "Lines 10-12 create one state instance, update it after retrieval, and move the workflow status forward.",
        "Line 13 prints the current state snapshot."
      ],
      viva: [
        "State tracks progress across agent steps.",
        "Explicit state improves debugging and control.",
        "State updates happen after actions and observations.",
        "Checkpointing helps long workflows."
      ],
      mistakes: [
        "Keeping important state only in free-form text.",
        "Mixing unrelated fields without structure.",
        "Not updating state after tool results."
      ],
      pitfalls: [
        "Pitfall: bloated state becomes hard to reason about. Mitigation: separate durable fields from temporary scratch data.",
        "Pitfall: inconsistent updates create bugs. Mitigation: centralize state transition rules and test them."
      ],
      revision: [
        "State is the agent's working memory.",
        "Store goal, outputs, progress, and key observations.",
        "Update state after every meaningful action.",
        "Use structured schemas where possible."
      ]
    },
    {
      title: "Complex Control Flow",
      summary:
        "Real agents need branching, retries, fallbacks, and loops rather than a single straight sequence of steps.",
      intuition: [
        "A simple pipeline works only if every step succeeds. Real systems must handle 'if retrieval fails, search again', 'if the answer is unsafe, revise', or 'if evidence is missing, ask a clarification question'.",
        "That is what complex control flow means in agentic AI."
      ],
      definitions: [
        { term: "Branching", meaning: "Choosing different next steps based on current state or results." },
        { term: "Retry", meaning: "Repeating a failed action, often with backoff or modified input." },
        { term: "Fallback", meaning: "An alternative path used when the preferred path fails." },
        { term: "Loop", meaning: "Repeating steps until a stop condition is met." }
      ],
      theory: [
        "Complex control flow is necessary when tool outputs are uncertain, environments are dynamic, or the task itself is iterative. The key is to make transitions explicit instead of hidden inside one giant prompt.",
        "Graph-based orchestration is popular because it makes these paths easier to visualize and maintain."
      ],
      math: [
        "Control flow can be represented as a directed graph where nodes are operations and edges are conditional transitions.",
        "A stop condition defines when the loop terminates."
      ],
      diagram: ascii(
        "Start -> retrieve -> [success?] -> answer",
        "                 \\-> retry -> [still fail?] -> fallback / ask user"
      ),
      example: [
        "A research agent may retry search with different keywords if no relevant papers are found. A tutoring agent may ask the student to clarify if the question is too vague.",
        "This is why agent frameworks often expose branching primitives."
      ],
      codeTitle: "Branching and fallback in a mini workflow",
      code: py(
        "query = 'rag definition'",
        "search_results = []",
        "",
        "if not search_results:",
        '    print("No result, retrying with broader query...")',
        "    query = 'retrieval augmented generation definition'",
        "    search_results = ['RAG combines retrieval and generation']",
        "",
        "if search_results:",
        '    print("Answer from search:", search_results[0])',
        "else:",
        '    print("Fallback: ask the user for more context.")'
      ),
      codeExplanation: [
        "Lines 1-2 start with a query and an empty search result set to simulate failure.",
        "Lines 4-7 branch into a retry path that broadens the query and tries again.",
        "Lines 9-12 either answer using the retrieved result or fall back to asking the user for clarification."
      ],
      viva: [
        "Complex control flow includes branching, retries, and fallbacks.",
        "Agents need explicit stop conditions.",
        "Graph thinking helps visualize workflows.",
        "Not every path should be buried in one prompt."
      ],
      mistakes: [
        "Assuming every tool call succeeds on the first try.",
        "Building one giant monolithic prompt instead of explicit flow.",
        "No fallback path for failure cases."
      ],
      pitfalls: [
        "Pitfall: endless loops burn tokens and time. Mitigation: set retry caps and escape conditions.",
        "Pitfall: fallback quality is poor. Mitigation: design graceful degradations such as clarifying questions or safe partial answers."
      ],
      revision: [
        "Real agents need branching logic.",
        "Add retries and fallbacks.",
        "Represent flow clearly.",
        "Always define termination rules."
      ]
    },
    {
      title: "LangGraph: Graphs, Nodes, Edges, State",
      summary:
        "LangGraph is a graph-based orchestration framework for building agent workflows with explicit state and transitions.",
      intuition: [
        "If LangChain feels like connecting steps in a sequence, LangGraph feels like drawing a stateful workflow map with branches and loops.",
        "This is useful for agents because they often need more than one straight line of execution."
      ],
      definitions: [
        { term: "Node", meaning: "A unit of work in the workflow, such as retrieve, summarize, or decide." },
        { term: "Edge", meaning: "A transition from one node to another." },
        { term: "StateGraph", meaning: "A LangGraph structure that manages stateful workflow transitions." },
        { term: "Compile", meaning: "Turning the graph definition into an executable workflow." }
      ],
      theory: [
        "LangGraph lets developers define state schemas, node functions, and graph transitions explicitly. This makes branching and looping workflows easier to reason about than hiding them in one prompt chain.",
        "It is especially useful for agentic systems that must combine memory, tool use, and conditional control flow."
      ],
      math: [
        "A workflow graph G = (V, E) contains nodes V and edges E.",
        "Execution propagates state across nodes according to graph edges and update rules."
      ],
      diagram: ascii(
        "START -> retrieve -> decide -> answer -> END",
        "                 \\-> retry -----^"
      ),
      example: [
        "A note assistant can use one node to retrieve lecture chunks, one node to decide whether evidence is enough, and another node to answer or retry.",
        "This makes the logic inspectable and extensible."
      ],
      codeTitle: "A minimal LangGraph state workflow",
      code: py(
        "from typing import TypedDict",
        "from langgraph.graph import StateGraph, START, END",
        "",
        "class NoteState(TypedDict):",
        "    question: str",
        "    context: str",
        "    answer: str",
        "",
        "def retrieve(state: NoteState):",
        '    return {"context": "Cross-validation evaluates performance across folds."}',
        "",
        "def answer(state: NoteState):",
        '    return {"answer": f"Based on context: {state[\'context\']}"}',
        "",
        "graph = StateGraph(NoteState)",
        'graph.add_node("retrieve", retrieve)',
        'graph.add_node("answer", answer)',
        "graph.add_edge(START, 'retrieve')",
        "graph.add_edge('retrieve', 'answer')",
        "graph.add_edge('answer', END)",
        "app = graph.compile()",
        "",
        'result = app.invoke({"question": "What is cross-validation?", "context": "", "answer": ""})',
        "print(result)"
      ),
      codeExplanation: [
        "Lines 1-2 import a typed state definition and the main LangGraph graph primitives.",
        "Lines 4-7 define the shared state fields used across nodes.",
        "Lines 9-10 define a retrieval node that writes context into state.",
        "Lines 12-13 define an answer node that uses that context.",
        "Lines 15-20 build the graph by adding nodes and edges from START to END.",
        "Lines 21-23 compile and invoke the graph on one sample question."
      ],
      viva: [
        "LangGraph models workflows as graphs with nodes and edges.",
        "State is passed and updated across nodes.",
        "Useful for branching and looping agents.",
        "Compile turns the graph definition into a runnable app."
      ],
      mistakes: [
        "Treating LangGraph as only a prompt templating tool.",
        "Leaving state undefined or inconsistent across nodes.",
        "Creating hidden transitions outside the graph design."
      ],
      pitfalls: [
        "Pitfall: graph complexity grows quickly. Mitigation: keep node responsibilities narrow and state schema clear.",
        "Pitfall: debugging becomes hard if nodes mutate unexpected fields. Mitigation: define typed state and controlled updates."
      ],
      revision: [
        "LangGraph = graph-based agent orchestration.",
        "Nodes do work, edges connect steps, state flows through.",
        "Strong for complex agent workflows.",
        "Explicit structure improves control."
      ]
    }
  ]
});

lectures.push({
  id: "lecture-20",
  number: 20,
  title: "Low-Code Automation",
  overview:
    "Low-code tools such as n8n let teams automate GenAI workflows visually, making it easier to integrate APIs, triggers, credentials, and agent logic without writing a full orchestration backend first.",
  focus: ["n8n basics", "Triggers", "Workflow replication"],
  sections: [
    {
      title: "n8n Introduction and Visual Workflows",
      summary:
        "n8n is a workflow automation platform where logic is represented visually as connected nodes.",
      intuition: [
        "Instead of writing a long script, you drag and connect blocks representing steps such as webhooks, database reads, LLM calls, or notifications.",
        "This is helpful for automation-heavy workflows where integration logic matters as much as model reasoning."
      ],
      definitions: [
        { term: "Workflow", meaning: "An ordered or branching sequence of automated steps." },
        { term: "Low-Code", meaning: "A development style that reduces hand-written code through visual or declarative tools." },
        { term: "Node Canvas", meaning: "The visual space where workflow steps are connected." },
        { term: "Execution", meaning: "One run of a workflow triggered by an event or schedule." }
      ],
      theory: [
        "n8n is popular because it connects APIs, databases, webhooks, and logic nodes in a visual way while still allowing custom code when needed.",
        "For GenAI, it can orchestrate prompt flows, document ingestion, notifications, webhooks, and lightweight agent-like automation."
      ],
      math: [
        "A workflow can be represented as a graph of nodes and transitions, similar to agent control flow.",
        "Low-code tools optimize developer productivity more than raw algorithmic novelty."
      ],
      diagram: ascii(
        "Trigger node -> LLM node -> parser node -> message / database node"
      ),
      example: [
        "A student can build an automation where uploading notes triggers summarization, then stores the summary in a sheet and sends a study reminder.",
        "This is a common low-code GenAI pattern."
      ],
      codeTitle: "Generating a minimal n8n workflow JSON",
      code: py(
        "import json",
        "",
        "workflow = {",
        '    "name": "LLM Notes Workflow",',
        '    "nodes": [',
        '        {"name": "Webhook", "type": "n8n-nodes-base.webhook"},',
        '        {"name": "LLM", "type": "n8n-nodes-base.httpRequest"},',
        '        {"name": "Respond", "type": "n8n-nodes-base.respondToWebhook"}',
        "    ],",
        '    "connections": {"Webhook": {"main": [[{"node": "LLM"}]]}, "LLM": {"main": [[{"node": "Respond"}]]}}',
        "}",
        "",
        "print(json.dumps(workflow, indent=2))"
      ),
      codeExplanation: [
        "Line 1 imports JSON formatting.",
        "Lines 3-10 create a small workflow description with a trigger node, an LLM call node, and a response node.",
        "Line 12 pretty-prints the workflow so the visual-logic structure is easy to inspect."
      ],
      viva: [
        "n8n is a visual low-code workflow tool.",
        "Workflows connect nodes representing steps.",
        "Useful for integrations and automation.",
        "GenAI workflows often begin with a trigger and end with a response or storage step."
      ],
      mistakes: [
        "Thinking low-code means no need to understand logic.",
        "Building giant unreadable canvases without modularity.",
        "Ignoring error paths in automation."
      ],
      pitfalls: [
        "Pitfall: visual workflows become messy at scale. Mitigation: split logic into sub-workflows or reusable modules.",
        "Pitfall: hidden API errors break automations silently. Mitigation: add monitoring, logging, and failure branches."
      ],
      revision: [
        "n8n = low-code automation canvas.",
        "Nodes are connected steps.",
        "Great for API and event integration.",
        "Still requires clear workflow design."
      ]
    },
    {
      title: "Nodes in n8n",
      summary:
        "Nodes are the building blocks of an n8n workflow, and each node performs one focused action.",
      intuition: [
        "Think of nodes as LEGO blocks: one receives a webhook, another transforms data, another calls an API, and another stores results.",
        "The power of the workflow comes from how these blocks are connected."
      ],
      definitions: [
        { term: "Trigger Node", meaning: "A node that starts the workflow when an event happens." },
        { term: "Action Node", meaning: "A node that performs an operation such as API call, transform, or database write." },
        { term: "Connection", meaning: "A link showing which node runs after another." },
        { term: "Data Payload", meaning: "The information passed between nodes during execution." }
      ],
      theory: [
        "n8n nodes can represent triggers, logic, data transformation, HTTP calls, storage connectors, and messaging tools. A workflow becomes easier to maintain when each node has one clear responsibility.",
        "For GenAI systems, common nodes include webhook triggers, document loaders, embedding calls, LLM requests, parsers, and notification outputs."
      ],
      math: [
        "Workflow state flows from node to node as structured payloads.",
        "Node granularity affects both readability and reuse."
      ],
      diagram: ascii(
        "Trigger -> transform -> LLM call -> post-process -> send output"
      ),
      example: [
        "A notes summarization workflow might use one node to receive a PDF, another to extract text, another to call an LLM, and a final node to store the summary.",
        "Each node has one clean job."
      ],
      codeTitle: "Representing n8n-style nodes in Python",
      code: py(
        "nodes = [",
        '    {"name": "Webhook Trigger", "role": "trigger"},',
        '    {"name": "Text Cleaner", "role": "transform"},',
        '    {"name": "LLM Request", "role": "action"},',
        '    {"name": "Save Result", "role": "output"}',
        "]",
        "",
        "for node in nodes:",
        '    print(node["name"], "->", node["role"])'
      ),
      codeExplanation: [
        "Lines 1-6 define four conceptual nodes with names and roles.",
        "Lines 8-9 iterate through them and print the workflow building blocks, reinforcing the idea that nodes are focused actions."
      ],
      viva: [
        "Nodes are the atomic workflow units in n8n.",
        "Trigger nodes start flows; action nodes do work.",
        "Connections pass data between nodes.",
        "Clear node responsibilities improve maintainability."
      ],
      mistakes: [
        "Putting too much logic into one giant node.",
        "Creating nodes without clear input/output expectations.",
        "Ignoring intermediate data format changes."
      ],
      pitfalls: [
        "Pitfall: node payloads become inconsistent. Mitigation: normalize data between steps.",
        "Pitfall: too many tiny nodes create clutter. Mitigation: choose sensible granularity."
      ],
      revision: [
        "Nodes are workflow building blocks.",
        "Triggers start, actions process, outputs finish.",
        "Connections carry payloads.",
        "Design clear responsibilities."
      ]
    },
    {
      title: "Managing Credentials in n8n",
      summary:
        "Automations often need API keys and service credentials, so secure credential handling is essential in low-code systems too.",
      intuition: [
        "Even though the workflow is visual, the secrets are still real. A low-code tool does not remove security responsibility.",
        "n8n stores credentials separately so workflow logic can reference them without hard-coding them into every node."
      ],
      definitions: [
        { term: "Credential", meaning: "Secret information used to authenticate to an external service." },
        { term: "Secret Store", meaning: "A protected place where credentials are saved." },
        { term: "Scoped Access", meaning: "Limiting credential power to only what a workflow needs." },
        { term: "Rotation", meaning: "Replacing a credential periodically or after exposure." }
      ],
      theory: [
        "Good n8n practice is similar to normal secure engineering: separate secrets from logic, restrict access, rotate keys, and avoid exposing them in logs or screenshots.",
        "This matters even more when workflows call commercial LLM APIs because accidental leakage can create both security and billing damage."
      ],
      math: [
        "Risk grows with duplication and exposure. Centralized credential management lowers the attack surface.",
        "Least privilege reduces expected blast radius if a secret leaks."
      ],
      diagram: ascii(
        "Credential store -> workflow node reference -> external API call"
      ),
      example: [
        "An n8n workflow calling OpenAI or Gemini should reference stored credentials rather than embedding raw keys in node text fields shared across screenshots or exports.",
        "This is a frequent practical viva point."
      ],
      codeTitle: "Loading workflow credentials from environment variables",
      code: py(
        "import os",
        "",
        "credentials = {",
        '    "OPENAI_API_KEY": os.getenv("OPENAI_API_KEY"),',
        '    "N8N_WEBHOOK_SECRET": os.getenv("N8N_WEBHOOK_SECRET")',
        "}",
        "",
        "for name, value in credentials.items():",
        '    print(name, "configured:", value is not None)'
      ),
      codeExplanation: [
        "Line 1 imports environment access.",
        "Lines 3-6 build a small credential dictionary from environment variables.",
        "Lines 8-9 print whether each credential is configured without exposing the secret itself."
      ],
      viva: [
        "Low-code tools still need secure secret management.",
        "Store credentials separately from workflow logic.",
        "Use least privilege and rotation.",
        "Do not leak credentials through logs or exports."
      ],
      mistakes: [
        "Putting secrets directly into shared workflow JSON.",
        "Using one all-powerful credential for every node.",
        "Forgetting to revoke exposed credentials."
      ],
      pitfalls: [
        "Pitfall: exported workflows accidentally contain secrets. Mitigation: inspect exports and use dedicated credential storage.",
        "Pitfall: team members overshare admin access. Mitigation: use role-based access controls where possible."
      ],
      revision: [
        "Credentials remain sensitive in low-code systems.",
        "Separate logic and secrets.",
        "Rotate and scope access.",
        "Avoid exposing secrets in workflow artifacts."
      ]
    },
    {
      title: "Triggers in Agentic AI Systems",
      summary:
        "Triggers decide when an automation or agent starts, such as on a webhook, schedule, file upload, or user event.",
      intuition: [
        "An agent or workflow should not run randomly. A trigger is the event that wakes it up and gives it an initial payload.",
        "In practical systems, triggers are how automations connect to the real world."
      ],
      definitions: [
        { term: "Trigger", meaning: "An event that starts a workflow or agent run." },
        { term: "Webhook", meaning: "An HTTP endpoint that starts a workflow when called." },
        { term: "Schedule Trigger", meaning: "A time-based event such as every hour or every day." },
        { term: "Event Payload", meaning: "The incoming data attached to the trigger." }
      ],
      theory: [
        "Triggers can be external, such as a user upload, or internal, such as a scheduled refresh of embeddings. Trigger choice affects freshness, latency, and system load.",
        "Agentic systems often combine triggers with branching logic so the workflow responds differently depending on the event content."
      ],
      math: [
        "A trigger defines the initial state state_0 of the workflow run.",
        "Trigger frequency affects resource usage and cost."
      ],
      diagram: ascii(
        "Event occurs -> trigger fires -> workflow starts with payload"
      ),
      example: [
        "A webhook can start a summarization agent when new lecture notes are uploaded. A daily schedule can re-index documents overnight.",
        "This is how agentic systems become operational rather than manual."
      ],
      codeTitle: "Triggering a local workflow through a webhook call",
      code: py(
        "import requests",
        "",
        "payload = {",
        '    "lecture": "RAG",',
        '    "task": "Generate revision notes"',
        "}",
        "",
        'response = requests.post("http://localhost:5678/webhook/notes-agent", json=payload, timeout=30)',
        'print("Status:", response.status_code)',
        'print("Body:", response.text)'
      ),
      codeExplanation: [
        "Line 1 imports requests.",
        "Lines 3-6 define a payload that would trigger an automation.",
        "Line 8 sends that payload to a local webhook endpoint, which is a common n8n trigger pattern.",
        "Lines 9-10 print the response returned by the workflow."
      ],
      viva: [
        "Triggers start workflows or agents.",
        "Webhooks and schedules are common trigger types.",
        "The trigger payload becomes the workflow's starting data.",
        "Trigger design affects freshness and cost."
      ],
      mistakes: [
        "Using expensive triggers too frequently without need.",
        "Ignoring malformed payload handling.",
        "Starting workflows without authentication checks on public webhooks."
      ],
      pitfalls: [
        "Pitfall: duplicate triggers cause duplicate executions. Mitigation: use idempotency checks or event deduplication.",
        "Pitfall: public webhooks are abused. Mitigation: require secrets, signatures, or authentication."
      ],
      revision: [
        "Triggers are workflow entry points.",
        "Webhook and schedule are common examples.",
        "Payload initializes workflow state.",
        "Secure and rate-limit public triggers."
      ]
    },
    {
      title: "Replicating LangChain Logic",
      summary:
        "Low-code workflows can visually reproduce many patterns commonly expressed in LangChain or hand-written Python chains.",
      intuition: [
        "A chain is just a sequence of steps: take input, retrieve context, generate an answer, and maybe store the result. n8n can express the same logic using nodes instead of Python code.",
        "This makes it easier for non-developers or mixed teams to inspect and modify the workflow."
      ],
      definitions: [
        { term: "Chain", meaning: "A sequence of connected operations where one step's output becomes the next step's input." },
        { term: "Orchestration", meaning: "Managing how multiple components work together in a larger workflow." },
        { term: "Transformation Step", meaning: "A step that reshapes or enriches data between major operations." },
        { term: "Visual Parity", meaning: "Representing the same logic in a visual workflow that could also be coded textually." }
      ],
      theory: [
        "Many LangChain-style flows, such as prompt template -> retriever -> model -> parser, can be mapped directly into low-code nodes. The difference is not the logic but the representation and developer experience.",
        "Low-code replication is especially useful for integration-heavy automations where observability and business-tool connectivity matter."
      ],
      math: [
        "A chain is function composition: output = f_3(f_2(f_1(input))).",
        "Low-code orchestration simply visualizes the same composition structure."
      ],
      diagram: ascii(
        "Input -> retrieve -> augment prompt -> generate -> parse -> store"
      ),
      example: [
        "A LangChain RAG pipeline that retrieves notes and generates an answer can be mirrored in n8n with retrieval nodes, an HTTP LLM node, and a formatting node.",
        "This is why low-code automation and agent frameworks often feel conceptually similar."
      ],
      codeTitle: "A Python chain that mirrors a low-code workflow",
      code: py(
        "def retrieve(question):",
        '    return "Cross-validation tests a model on multiple folds."',
        "",
        "def augment_prompt(question, context):",
        '    return f"Answer only from this context: {context}\\nQuestion: {question}"',
        "",
        "def generate(prompt):",
        '    return f"Mock answer based on prompt: {prompt}"',
        "",
        'question = "What does cross-validation do?"',
        "context = retrieve(question)",
        "prompt = augment_prompt(question, context)",
        "answer = generate(prompt)",
        "print(answer)"
      ),
      codeExplanation: [
        "Lines 1-2 define a retrieval step.",
        "Lines 4-5 define a prompt-augmentation step that injects context.",
        "Lines 7-8 define a generation step.",
        "Lines 10-13 run the steps sequentially, exactly like a simple workflow chain."
      ],
      viva: [
        "Low-code workflows can mirror LangChain-style chains.",
        "The logic is sequential function composition.",
        "Visual orchestration helps inspection and integration.",
        "Representation differs, core pipeline idea stays similar."
      ],
      mistakes: [
        "Thinking low-code and code-first orchestration are fundamentally unrelated.",
        "Overcomplicating a chain that could remain simple.",
        "Ignoring how data is transformed between steps."
      ],
      pitfalls: [
        "Pitfall: visual workflows hide important prompt details. Mitigation: document node configuration clearly.",
        "Pitfall: chain steps drift apart without tests. Mitigation: validate intermediate outputs and workflow contracts."
      ],
      revision: [
        "Chains are step-by-step compositions.",
        "n8n can visualize many LangChain patterns.",
        "Retrieve -> augment -> generate is a core pattern.",
        "Clarity between steps matters in any representation."
      ]
    }
  ]
});

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderParagraphs(paragraphs) {
  return paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
}

function renderDefinitions(definitions) {
  return `
    <div class="note-block">
      <h4>Basic word definitions</h4>
      <dl class="definition-list">
        ${definitions
          .map(
            (item) =>
              `<dt>${escapeHtml(item.term)}</dt><dd>${escapeHtml(item.meaning)}</dd>`
          )
          .join("")}
      </dl>
    </div>
  `;
}

function renderList(title, items) {
  return `
    <div class="note-block">
      <h4>${title}</h4>
      <ul class="bullet-list">
        ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </div>
  `;
}

function renderMath(formulas) {
  return `
    <div class="note-block">
      <h4>Mathematical formulation with formulas</h4>
      <ul class="formula-list">
        ${formulas.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </div>
  `;
}

function renderAscii(diagram) {
  return `
    <div class="note-block">
      <h4>ASCII diagram</h4>
      <pre class="ascii-box">${escapeHtml(diagram)}</pre>
    </div>
  `;
}

function renderCodeBlock(section, lectureNumber, topicNumber) {
  return `
    <div class="note-block">
      <h4>Python implementation with full working code</h4>
      <div class="code-shell">
        <div class="code-head">
          <strong>${escapeHtml(section.codeTitle)}</strong>
          <button
            class="copy-button"
            type="button"
            data-code-id="lecture-${lectureNumber}-topic-${topicNumber}"
          >
            Copy code
          </button>
        </div>
        <pre><code id="lecture-${lectureNumber}-topic-${topicNumber}">${escapeHtml(
          section.code
        )}</code></pre>
      </div>
    </div>
  `;
}

function renderCodeExplanation(explanations) {
  return `
    <div class="note-block">
      <h4>Line-by-line explanation of code</h4>
      <ol class="line-list">
        ${explanations.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ol>
    </div>
  `;
}

function renderSection(section, lectureNumber, topicNumber) {
  return `
    <section class="topic-card">
      <div class="topic-header">
        <div class="topic-number">${String(topicNumber).padStart(2, "0")}</div>
        <div>
          <h3>${escapeHtml(section.title)}</h3>
          <p class="topic-summary">${escapeHtml(section.summary)}</p>
        </div>
      </div>
      <div class="note-stack">
        <div class="note-block">
          <h4>Beginner intuition, layman definition</h4>
          ${renderParagraphs(section.intuition)}
        </div>
        ${renderDefinitions(section.definitions)}
        <div class="note-block">
          <h4>Deep theory, layman definitions</h4>
          ${renderParagraphs(section.theory)}
        </div>
        ${renderMath(section.math)}
        ${renderAscii(section.diagram)}
        <div class="note-block">
          <h4>Real-world example</h4>
          ${renderParagraphs(section.example)}
        </div>
        ${renderCodeBlock(section, lectureNumber, topicNumber)}
        ${renderCodeExplanation(section.codeExplanation)}
        ${renderList("MCQ / viva important points", section.viva)}
        ${renderList("Common mistakes", section.mistakes)}
        ${renderList("Advanced pitfalls and mitigations", section.pitfalls)}
        ${renderList("Quick revision notes", section.revision)}
      </div>
    </section>
  `;
}

const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const lectureNav = document.getElementById("lectureNav");
const lectureContent = document.getElementById("lectureContent");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const themeToggle = document.getElementById("themeToggle");
const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");
const searchStatus = document.getElementById("searchStatus");
const activeLectureLabel = document.getElementById("activeLectureLabel");
const visitedCount = document.getElementById("visitedCount");
const topicCount = document.getElementById("topicCount");
const backToTop = document.getElementById("backToTop");
const mobileMenu = document.getElementById("mobileMenu");
const mobileClose = document.getElementById("mobileClose");

const state = {
  activeLectureId: localStorage.getItem("ml-notes-active-lecture") || lectures[0].id,
  theme: localStorage.getItem("ml-notes-theme") || "light",
  visited: new Set(JSON.parse(localStorage.getItem("ml-notes-visited") || "[]"))
};

function persistVisited() {
  localStorage.setItem("ml-notes-visited", JSON.stringify([...state.visited]));
}

function getActiveLecture() {
  return lectures.find((lecture) => lecture.id === state.activeLectureId) || lectures[0];
}

function renderSidebar() {
  lectureNav.innerHTML = lectures
    .map(
      (lecture) => `
        <button
          class="lecture-button ${lecture.id === state.activeLectureId ? "active" : ""} ${
            state.visited.has(lecture.id) ? "visited" : ""
          }"
          type="button"
          data-lecture-id="${lecture.id}"
        >
          <strong>Lecture ${lecture.number}</strong>
          <span>${escapeHtml(lecture.title)}</span>
          <span class="lecture-button-meta">${lecture.sections.length} subtopics</span>
        </button>
      `
    )
    .join("");
}

function updateMetrics() {
  const totalTopics = lectures.reduce((count, lecture) => count + lecture.sections.length, 0);
  topicCount.textContent = String(totalTopics);
  visitedCount.textContent = `${state.visited.size} / ${lectures.length}`;
}

function renderLecture() {
  const lecture = getActiveLecture();
  activeLectureLabel.textContent = `Lecture ${lecture.number}: ${lecture.title}`;
  lectureContent.innerHTML = `
    <section class="lecture-hero">
      <p class="lecture-label">Lecture ${lecture.number}</p>
      <h2>${escapeHtml(lecture.title)}</h2>
      <p>${escapeHtml(lecture.overview)}</p>
      <div class="lecture-badges">
        ${lecture.focus.map((item) => `<span class="lecture-badge">${escapeHtml(item)}</span>`).join("")}
      </div>
    </section>
    <div class="lecture-grid">
      ${lecture.sections
        .map((section, index) => renderSection(section, lecture.number, index + 1))
        .join("")}
    </div>
  `;
  applySearch(searchInput.value.trim());
}

function setTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  localStorage.setItem("ml-notes-theme", theme);
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarBackdrop.classList.remove("open");
}

function openSidebar() {
  sidebar.classList.add("open");
  sidebarBackdrop.classList.add("open");
}

function clearHighlights(container) {
  container.querySelectorAll('mark[data-search="true"]').forEach((mark) => {
    mark.replaceWith(document.createTextNode(mark.textContent));
  });
  container.normalize();
}

function applySearch(query) {
  clearHighlights(lectureContent);

  if (!query) {
    searchStatus.textContent = "Search is scoped to the visible lecture.";
    return;
  }

  const matcher = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
  const walker = document.createTreeWalker(
    lectureContent,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        if (!node.nodeValue.trim()) {
          return NodeFilter.FILTER_REJECT;
        }
        const parentTag = node.parentElement?.tagName;
        if (["SCRIPT", "STYLE", "BUTTON"].includes(parentTag)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );

  const textNodes = [];
  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
  }

  let totalMatches = 0;
  textNodes.forEach((node) => {
    const text = node.nodeValue;
    if (!matcher.test(text)) {
      matcher.lastIndex = 0;
      return;
    }

    matcher.lastIndex = 0;
    const fragment = document.createDocumentFragment();
    let lastIndex = 0;
    let match;
    while ((match = matcher.exec(text)) !== null) {
      totalMatches += 1;
      fragment.append(document.createTextNode(text.slice(lastIndex, match.index)));
      const mark = document.createElement("mark");
      mark.dataset.search = "true";
      mark.textContent = match[0];
      fragment.append(mark);
      lastIndex = match.index + match[0].length;
    }
    fragment.append(document.createTextNode(text.slice(lastIndex)));
    node.parentNode.replaceChild(fragment, node);
  });

  searchStatus.textContent =
    totalMatches > 0
      ? `${totalMatches} match${totalMatches === 1 ? "" : "es"} found in the current lecture.`
      : "No match found in the current lecture.";
}

function updateProgress() {
  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;
  progressFill.style.width = `${percent}%`;
  progressLabel.textContent = `${Math.round(percent)}%`;
  backToTop.classList.toggle("visible", scrollTop > 360);
}

lectureNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-lecture-id]");
  if (!button) {
    return;
  }
  state.activeLectureId = button.dataset.lectureId;
  state.visited.add(state.activeLectureId);
  localStorage.setItem("ml-notes-active-lecture", state.activeLectureId);
  persistVisited();
  renderSidebar();
  renderLecture();
  updateMetrics();
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

lectureContent.addEventListener("click", async (event) => {
  const button = event.target.closest(".copy-button");
  if (!button) {
    return;
  }
  const codeElement = document.getElementById(button.dataset.codeId);
  if (!codeElement) {
    return;
  }
  try {
    await navigator.clipboard.writeText(codeElement.textContent);
    const originalLabel = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = originalLabel;
    }, 1400);
  } catch (error) {
    button.textContent = "Copy failed";
    window.setTimeout(() => {
      button.textContent = "Copy code";
    }, 1400);
  }
});

searchInput.addEventListener("input", () => {
  applySearch(searchInput.value.trim());
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  applySearch("");
});

themeToggle.addEventListener("click", () => {
  setTheme(state.theme === "dark" ? "light" : "dark");
});

mobileMenu.addEventListener("click", openSidebar);
mobileClose.addEventListener("click", closeSidebar);
sidebarBackdrop.addEventListener("click", closeSidebar);
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", updateProgress);
window.addEventListener("resize", updateProgress);

if (!state.visited.size) {
  state.visited.add(state.activeLectureId);
  persistVisited();
}

setTheme(state.theme);
renderSidebar();
renderLecture();
updateMetrics();
updateProgress();
