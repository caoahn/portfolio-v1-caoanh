# Test Suite Documentation

## Overview
Đây là test suite toàn diện cho dự án Portfolio React TypeScript. Test suite bao gồm unit tests và integration tests cho tất cả các component và pages.

## Test Structure

### Unit Tests
- **Hero.test.tsx**: Test component Hero với các chức năng scroll, animation, và social links
- **About.test.tsx**: Test component About với IntersectionObserver và animation effects
- **Skills.test.tsx**: Test component Skills với tab switching và skill display
- **Projects.test.tsx**: Test component Projects với navigation và project data
- **Contact.test.tsx**: Test component Contact với form submission và validation
- **Navigation.test.tsx**: Test component Navigation với mobile menu và scroll effects
- **Footer.test.tsx**: Test component Footer với copyright và responsive layout
- **ThemeToggle.test.tsx**: Test component ThemeToggle với theme switching
- **ThemeProvider.test.tsx**: Test ThemeProvider context với localStorage integration

### Integration Tests
- **Index.test.tsx**: Test trang chủ với tất cả component sections
- **NotFound.test.tsx**: Test trang 404 với error logging
- **ProjectDetail.test.tsx**: Test trang chi tiết project với routing
- **App.test.tsx**: Test component App với providers và routing setup

## Test Coverage Areas

### Functionality Tests
- ✅ Component rendering
- ✅ User interactions (clicks, form inputs)
- ✅ Navigation and routing
- ✅ Theme switching
- ✅ Form validation and submission
- ✅ Responsive design classes

### Edge Cases
- ✅ Invalid routes (404 handling)
- ✅ Invalid project IDs
- ✅ Missing elements in DOM
- ✅ localStorage availability
- ✅ Window object mocking

### Accessibility Tests
- ✅ Semantic HTML structure
- ✅ Screen reader compatibility
- ✅ Keyboard navigation
- ✅ ARIA attributes

### Performance Tests
- ✅ Component unmounting cleanup
- ✅ Event listener cleanup
- ✅ Memory leak prevention

## Mocking Strategy

### External Dependencies
- `react-router-dom`: Mock navigation functions
- `@tanstack/react-query`: Mock QueryClient
- Asset imports: Mock image files
- Toast notifications: Mock useToast hook

### Browser APIs
- `IntersectionObserver`: Mock for animation triggers
- `localStorage`: Mock for theme persistence
- `window.scrollTo`: Mock for scroll behavior
- `window.matchMedia`: Mock for responsive design

## Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm run test Hero.test.tsx
```

## Test Configuration

### Vitest Config
- Global test environment: jsdom
- Setup file: `src/tests/setup.ts`
- TypeScript support enabled
- CSS imports enabled

### Setup File Features
- Global test utilities
- Browser API mocks
- Common test helpers
- DOM environment setup

## Best Practices Followed

### Test Structure
- Descriptive test names
- Grouped related tests
- Clear arrange-act-assert pattern
- Proper cleanup in afterEach/beforeEach

### Mock Strategy
- Minimal mocking approach
- Mock only external dependencies
- Preserve component behavior
- Use real implementations when possible

### Assertions
- Specific and meaningful assertions
- Test user-visible behavior
- Avoid implementation details
- Test error states and edge cases

## Coverage Goals

- **Components**: 100% of public functionality
- **Pages**: All routing scenarios
- **Utils**: Critical business logic
- **Integration**: User workflows

## Maintenance

### Adding New Tests
1. Follow existing naming conventions
2. Use appropriate mocking strategy
3. Test both happy path and edge cases
4. Ensure proper cleanup

### Updating Tests
1. Keep tests in sync with component changes
2. Update mocks when dependencies change
3. Maintain test documentation
4. Review coverage reports regularly