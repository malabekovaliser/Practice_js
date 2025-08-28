import styled from "@emotion/styled";

interface propsType {
  h1Text?: string;

  sulkaRef?: any;
  linkText?: string;
}
const Card = (props: propsType) => {
  return (
    <CardDiv>
      <H2>{props.h1Text}</H2>
      <VideoDiv>
        <A href={props.sulkaRef}>{props.linkText}</A>
      </VideoDiv>
    </CardDiv>
  );
};

const CardDiv = styled("div")({
  maxWidth: "600px",
  maxHeight: "150px",
  backgroundColor: "#999999",
  borderRadius: "12px",

  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",

  gap: "20px",
});

const H2 = styled("h2")({});

const A = styled("a")({
  textDecoration: "none",
  fontSize: "30px",
  color: "#fff",
});
const VideoDiv = styled("div")({
  backgroundColor: "#404040",
  width: "100px",
  height: "35px",
  borderRadius: "12px",

  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
});
export default Card;
