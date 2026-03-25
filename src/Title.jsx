import styled from "styled-components";
import WeatherWidget from "./WeatherWidget";

const HeaderContainer = styled.header`
  display: flex;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 15px 20px;
  text-align: center;
  justify-content: space-between;
  border-radius: 8px 8px 0 0;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
`;

const EmptySpace = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-start;
`;

const TitleAndSubTitle = styled.div`
  flex: 2;
`;

const MainTitle = styled.h1`
  color: white;
  margin: 0;
  font-size: 2.2rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;

const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  margin: 10px 0 0 0;
  font-size: 1rem;
  font-weight: 300;
`;

const WeatherWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
`;

export default function Title() {
  return (
    <HeaderContainer>
      <EmptySpace />
      <TitleAndSubTitle>
        <MainTitle>Task Manager</MainTitle>
        <Subtitle>Keep track of your daily goals</Subtitle>
      </TitleAndSubTitle>
      <WeatherWrapper>
        <WeatherWidget></WeatherWidget>
      </WeatherWrapper>
    </HeaderContainer>
  );
}
