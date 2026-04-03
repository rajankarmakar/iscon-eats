import { SignIn } from "@clerk/nextjs";
import { Center, Box } from "@chakra-ui/react";

export default function SignInPage() {
  return (
    <Center minH="100vh" bg="stone.50">
      <Box>
        <SignIn />
      </Box>
    </Center>
  );
}
